-- Civillion: initial schema.
-- Every table has row-level security. Clients (roles anon/authenticated) read only their own rows;
-- shared views (leaderboards, groups) go through SECURITY DEFINER functions that expose only display
-- names and scores. Daily results and sessions are written only by the `daily` Edge Function (service role).

-- ─────────────────────────────────────────────────────────────── profiles
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_display_name_ok check (
    display_name is null
    or (
      char_length(display_name) between 2 and 24
      and display_name = btrim(display_name)
      -- no control characters, markup, emails or links
      and display_name !~ '[[:cntrl:]<>@/\\:]'
    )
  )
);
comment on table public.profiles is 'One row per auth user (anonymous included). Display names appear on leaderboards.';

alter table public.profiles enable row level security;
create policy "profiles: read own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "profiles: update own" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- New auth user (anonymous sign-in, magic link, OAuth, password) -> profile row.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Name shown on leaderboards: the chosen display name, else a stable pseudonym (never the email).
create function public.public_name(p_user uuid, p_name text) returns text
language sql immutable set search_path = '' as $$
  select coalesce(nullif(p_name, ''), 'Engineer ' || upper(substr(md5(p_user::text), 1, 4)));
$$;

-- ─────────────────────────────────────────────────────────────── daily (server-scored)
-- One scored attempt per user per (America/New_York) day. Items hold the per-prompt server clock
-- (openedAt), the settled answer and guess counts. Written only by the `daily` Edge Function.
create table public.daily_sessions (
  user_id uuid not null references auth.users (id) on delete cascade,
  date_key date not null,
  daily_no int not null check (daily_no >= 1),
  content_fp text not null,
  prompt_ids text[] not null,
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  rev int not null default 0,
  primary key (user_id, date_key)
);
alter table public.daily_sessions enable row level security;
create policy "daily_sessions: read own" on public.daily_sessions
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.daily_sessions from anon, authenticated;
grant select on public.daily_sessions to authenticated;

create table public.daily_results (
  user_id uuid not null references auth.users (id) on delete cascade,
  date_key date not null,
  daily_no int not null check (daily_no >= 1),
  points int not null check (points between 0 and 700),
  -- one entry per prompt: tier 0-5, or -1 for a miss
  tiers smallint[] not null check (cardinality(tiers) between 1 and 10 and -1 <= all (tiers) and 5 >= all (tiers)),
  answered smallint not null check (answered >= 0),
  finished_at timestamptz not null default now(),
  primary key (user_id, date_key)
);
create index daily_results_day_points on public.daily_results (date_key, points desc);
alter table public.daily_results enable row level security;
create policy "daily_results: read own" on public.daily_results
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.daily_results from anon, authenticated;
grant select on public.daily_results to authenticated;

-- ─────────────────────────────────────────────────────────────── play history (stats sync)
-- The client's round records, so stats and streaks follow a signed-in player across devices.
-- Clients may add unranked rounds and delete their own; ranked dailies are written by the server.
create table public.user_rounds (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (id ~ '^[a-z]+-[0-9a-z-]{1,40}$'),
  mode text not null check (mode in ('daily', 'practice', 'fe')),
  date_key date not null,
  daily_no int,
  ranked boolean not null default false,
  points int not null check (points between 0 and 700),
  items jsonb not null check (
    jsonb_typeof(items) = 'array' and jsonb_array_length(items) <= 10 and pg_column_size(items) < 16000
  ),
  played_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.user_rounds enable row level security;
create policy "user_rounds: read own" on public.user_rounds
  for select to authenticated using (user_id = (select auth.uid()));
create policy "user_rounds: add own unranked" on public.user_rounds
  for insert to authenticated with check (user_id = (select auth.uid()) and not ranked);
create policy "user_rounds: delete own" on public.user_rounds
  for delete to authenticated using (user_id = (select auth.uid()));
revoke all on public.user_rounds from anon, authenticated;
grant select, insert, delete on public.user_rounds to authenticated;

-- ─────────────────────────────────────────────────────────────── private groups
create table public.groups (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  name text not null check (
    char_length(name) between 2 and 40 and name = btrim(name) and name !~ '[[:cntrl:]<>]'
  ),
  owner_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create table public.group_members (
  group_id uuid not null references public.groups (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
create index group_members_user on public.group_members (user_id);

create function public.is_group_member(p_group uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.group_members m where m.group_id = p_group and m.user_id = (select auth.uid())
  );
$$;
revoke execute on function public.is_group_member(uuid) from public, anon;
grant execute on function public.is_group_member(uuid) to authenticated;

alter table public.groups enable row level security;
alter table public.group_members enable row level security;
create policy "groups: members read" on public.groups
  for select to authenticated using (public.is_group_member(id));
create policy "groups: owner deletes" on public.groups
  for delete to authenticated using (owner_id = (select auth.uid()));
create policy "group_members: members read" on public.group_members
  for select to authenticated using (public.is_group_member(group_id));
create policy "group_members: leave" on public.group_members
  for delete to authenticated using (user_id = (select auth.uid()));
revoke all on public.groups, public.group_members from anon, authenticated;
grant select, delete on public.groups, public.group_members to authenticated;

-- Join codes: 6 characters from an alphabet without 0/O/1/I, drawn from gen_random_uuid() (CSPRNG).
create function public.new_group_code() returns text
language plpgsql volatile set search_path = '' as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  b bytea := uuid_send(gen_random_uuid());
  out text := '';
begin
  for i in 0..5 loop
    out := out || substr(alphabet, (get_byte(b, i) % 32) + 1, 1);
  end loop;
  return out;
end $$;
revoke execute on function public.new_group_code() from public, anon, authenticated;

create function public.create_group(p_name text)
returns table (id uuid, code text, name text)
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  g public.groups;
begin
  if me is null then raise exception 'Sign in first' using errcode = '28000'; end if;
  if (select count(*) from public.groups x where x.owner_id = me) >= 10 then
    raise exception 'You can own up to 10 groups' using errcode = 'P0001';
  end if;
  for attempt in 1..8 loop
    begin
      insert into public.groups (code, name, owner_id)
        values (public.new_group_code(), btrim(p_name), me) returning * into g;
      exit;
    exception when unique_violation then
      if attempt = 8 then raise; end if;
    end;
  end loop;
  insert into public.group_members (group_id, user_id) values (g.id, me);
  return query select g.id, g.code, g.name;
end $$;
revoke execute on function public.create_group(text) from public, anon;
grant execute on function public.create_group(text) to authenticated;

create function public.join_group(p_code text)
returns table (id uuid, code text, name text)
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  g public.groups;
begin
  if me is null then raise exception 'Sign in first' using errcode = '28000'; end if;
  select * into g from public.groups x where x.code = upper(btrim(p_code));
  if not found then raise exception 'No group with that code' using errcode = 'P0002'; end if;
  if not exists (select 1 from public.group_members m where m.group_id = g.id and m.user_id = me) then
    if (select count(*) from public.group_members m where m.user_id = me) >= 30 then
      raise exception 'You can be in up to 30 groups' using errcode = 'P0001';
    end if;
    if (select count(*) from public.group_members m where m.group_id = g.id) >= 500 then
      raise exception 'That group is full' using errcode = 'P0001';
    end if;
    insert into public.group_members (group_id, user_id) values (g.id, me);
  end if;
  return query select g.id, g.code, g.name;
end $$;
revoke execute on function public.join_group(text) from public, anon;
grant execute on function public.join_group(text) to authenticated;

create function public.my_groups()
returns table (id uuid, code text, name text, members bigint, is_owner boolean)
language sql stable security definer set search_path = '' as $$
  select g.id, g.code, g.name,
         (select count(*) from public.group_members c where c.group_id = g.id),
         g.owner_id = (select auth.uid())
  from public.groups g
  join public.group_members m on m.group_id = g.id and m.user_id = (select auth.uid())
  order by m.joined_at;
$$;
revoke execute on function public.my_groups() from public, anon;
grant execute on function public.my_groups() to authenticated;

-- ─────────────────────────────────────────────────────────────── leaderboards
-- Ranked players are signed-in (non-anonymous) accounts. An anonymous caller still sees their own row
-- (is_me) so they know where they would stand. Optional p_group limits to a private group the caller is in.
create function public.today_et() returns date
language sql stable set search_path = '' as $$
  select (now() at time zone 'America/New_York')::date;
$$;

create function public.check_group(p_group uuid) returns void
language plpgsql stable security definer set search_path = '' as $$
begin
  if p_group is not null and not public.is_group_member(p_group) then
    raise exception 'Not a member of that group' using errcode = '42501';
  end if;
end $$;
revoke execute on function public.check_group(uuid) from public, anon, authenticated;

create function public.leaderboard_daily(p_date date default null, p_group uuid default null, p_limit int default 50)
returns table (rank bigint, display_name text, points int, tiers smallint[], is_me boolean)
language plpgsql stable security definer set search_path = '' as $$
declare
  d date := coalesce(p_date, public.today_et());
  me uuid := (select auth.uid());
  lim int := greatest(1, least(coalesce(p_limit, 50), 100));
begin
  perform public.check_group(p_group);
  return query
  with base as (
    select r.user_id, r.points, r.tiers, r.finished_at
    from public.daily_results r
    join auth.users u on u.id = r.user_id
    where r.date_key = d
      and (not u.is_anonymous or r.user_id = me)
      and (p_group is null or exists (
        select 1 from public.group_members m where m.group_id = p_group and m.user_id = r.user_id))
  ), ranked as (
    select b.*, rank() over (order by b.points desc) as rk,
           row_number() over (order by b.points desc, b.finished_at, b.user_id) as rn
    from base b
  )
  select x.rk, public.public_name(x.user_id, p.display_name), x.points, x.tiers, coalesce(x.user_id = me, false)
  from ranked x left join public.profiles p on p.id = x.user_id
  where x.rn <= lim or coalesce(x.user_id = me, false)
  order by x.rn;
end $$;

-- All-time: total height climbed in ranked dailies (points summed), with dailies played and best day.
create function public.leaderboard_alltime(p_group uuid default null, p_limit int default 50)
returns table (rank bigint, display_name text, total_points bigint, dailies bigint, best int, is_me boolean)
language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  lim int := greatest(1, least(coalesce(p_limit, 50), 100));
begin
  perform public.check_group(p_group);
  return query
  with base as (
    select r.user_id, sum(r.points)::bigint as total, count(*)::bigint as n, max(r.points) as best
    from public.daily_results r
    join auth.users u on u.id = r.user_id
    where (not u.is_anonymous or r.user_id = me)
      and (p_group is null or exists (
        select 1 from public.group_members m where m.group_id = p_group and m.user_id = r.user_id))
    group by r.user_id
  ), ranked as (
    select b.*, rank() over (order by b.total desc) as rk,
           row_number() over (order by b.total desc, b.n, b.user_id) as rn
    from base b
  )
  select x.rk, public.public_name(x.user_id, p.display_name), x.total, x.n, x.best, coalesce(x.user_id = me, false)
  from ranked x left join public.profiles p on p.id = x.user_id
  where x.rn <= lim or coalesce(x.user_id = me, false)
  order by x.rn;
end $$;

-- Streaks of consecutive ranked dailies. "Current" counts a run that ends today or yesterday (ET).
create function public.leaderboard_streaks(p_group uuid default null, p_limit int default 50)
returns table (rank bigint, display_name text, current_streak bigint, longest_streak bigint, is_me boolean)
language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  lim int := greatest(1, least(coalesce(p_limit, 50), 100));
  today date := public.today_et();
begin
  perform public.check_group(p_group);
  return query
  with days as (
    select r.user_id, r.date_key,
           r.date_key - (row_number() over (partition by r.user_id order by r.date_key))::int as island
    from public.daily_results r
    join auth.users u on u.id = r.user_id
    where (not u.is_anonymous or r.user_id = me)
      and (p_group is null or exists (
        select 1 from public.group_members m where m.group_id = p_group and m.user_id = r.user_id))
  ), runs as (
    select d.user_id, count(*)::bigint as len, max(d.date_key) as last_day from days d group by d.user_id, d.island
  ), agg as (
    select ru.user_id, max(ru.len) as longest,
           coalesce(max(ru.len) filter (where ru.last_day >= today - 1), 0)::bigint as cur
    from runs ru group by ru.user_id
  ), ranked as (
    select a.*, rank() over (order by a.cur desc, a.longest desc) as rk,
           row_number() over (order by a.cur desc, a.longest desc, a.user_id) as rn
    from agg a
  )
  select x.rk, public.public_name(x.user_id, p.display_name), x.cur, x.longest, coalesce(x.user_id = me, false)
  from ranked x left join public.profiles p on p.id = x.user_id
  where x.rn <= lim or coalesce(x.user_id = me, false)
  order by x.rn;
end $$;

revoke execute on function public.leaderboard_daily(date, uuid, int) from public;
revoke execute on function public.leaderboard_alltime(uuid, int) from public;
revoke execute on function public.leaderboard_streaks(uuid, int) from public;
grant execute on function public.leaderboard_daily(date, uuid, int) to anon, authenticated;
grant execute on function public.leaderboard_alltime(uuid, int) to anon, authenticated;
grant execute on function public.leaderboard_streaks(uuid, int) to anon, authenticated;

-- ─────────────────────────────────────────────────────────────── LLM judge (service role only)
-- Cached verdicts double as the content-review queue: unlisted answers the judge accepted
-- (verdict 'new', reviewed = false) are candidates to add to the bank.
create table public.judge_cache (
  prompt_id text not null,
  prompt_fp text not null,
  input_key text not null,
  verdict text not null check (verdict in ('listed', 'new', 'reject')),
  answer_name text,
  tier smallint check (tier between 0 and 5),
  reason text,
  raw_input text not null,
  reviewed boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (prompt_id, prompt_fp, input_key)
);
create index judge_cache_review on public.judge_cache (reviewed, verdict) where not reviewed;
alter table public.judge_cache enable row level security;
revoke all on public.judge_cache from anon, authenticated;

create table public.judge_usage (
  user_id uuid not null,
  day date not null,
  calls int not null default 0,
  primary key (user_id, day)
);
alter table public.judge_usage enable row level security;
revoke all on public.judge_usage from anon, authenticated;

-- Atomically count one judge call; false once the limit is reached. The all-zero uuid is the global counter.
create function public.judge_take(p_user uuid, p_day date, p_limit int) returns boolean
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  insert into public.judge_usage as j (user_id, day, calls) values (p_user, p_day, 1)
  on conflict (user_id, day) do update set calls = j.calls + 1 where j.calls < p_limit
  returning calls into n;
  return n is not null;
end $$;
revoke execute on function public.judge_take(uuid, date, int) from public, anon, authenticated;
grant execute on function public.judge_take(uuid, date, int) to service_role;
