# Deploying Civillion

Civillion has two parts:

- **The web app** is a static Vite PWA. Host it on Vercel or any static host. It works with no backend at all: practice, FE mode and an unranked daily all run in the browser.
- **The backend** is a Supabase project. It holds accounts, server-scored dailies, leaderboards, private groups, stat sync, online Hard Hat Party rooms and the optional AI judge. It consists of SQL migrations in `supabase/migrations/` (with Row Level Security on every table) and three Edge Functions:

  | Function | What it does |
  | --- | --- |
  | `daily` | Starts a daily, scores each guess on the server and saves the result. Reveals the answers only after the round ends. |
  | `judge` | Optional. Asks Claude about answers that aren't on the list. Off unless a key is set. |
  | `account` | Deletes the caller's account and all of their data. |

Online party rooms need no tables or functions: they run on Supabase **Realtime** public channels named `party:<CODE>` (broadcast for game state, presence for who's in the room). The host's browser runs the game; everyone else sends their moves. Same-screen parties never touch the backend.

Allow about 45 minutes the first time. Dashboard menu names change from time to time. If one of the paths below doesn't match exactly, look for the setting by its name.

---

## Fastest launch: the web app only (about 10 minutes)
You can ship the game first and add the backend later. Without Supabase every mode works (Daily, Practice, FE Exam, same-screen Hard Hat Party), the daily is scored in the browser and marked unranked, and Leaderboards, accounts and online party rooms explain that they need a server.
1. Pick the launch date (step 1 below).
2. In Vercel: **Add New → Project →** import the GitHub repo. Set **Node.js Version** to 22. Add one environment variable, `VITE_DAILY_EPOCH`, plus `VITE_SITE_URL` once you know the domain. Deploy.
3. Play a round on the production URL, then reload with the network off (DevTools → Network → Offline): practice still works from the service worker.

When you add the backend later, do steps 2–7 and add the two `VITE_SUPABASE_*` variables. The launch date must stay the same.

## 0. Prerequisites
- Node 22 and npm. Run `npm ci` in the repo.
- A Supabase account (https://supabase.com) and a Vercel account linked to the GitHub repo.
- The Supabase CLI, run through `npx` (no install needed). Every command below starts with `npx supabase`.
- Optional: a Google Cloud project for "Continue with Google", and an Anthropic API key for the judge.

## 1. Pick the launch date
Choose the date of **Daily #1** (America/New_York), for example `2027-01-11`. It goes in two places:
- `DAILY_EPOCH`, a function secret;
- `VITE_DAILY_EPOCH`, a Vercel variable.

The two values must match, and **you can never change them after launch**. The daily number and the 7-prompt schedule are both computed from this date. Pick **today or a later date**, and never one before **2026-12-15**: the schedule only draws prompts whose `addedOn` is on or before each day, and the first prompts were added on 2026-12-15.

## 2. Create the Supabase project
1. In the Supabase dashboard, create a new project. Pick a region near your players (us-east for a US audience) and save the database password in your password manager.
2. From the repo root, link the project and apply the schema:

```bash
npx supabase login
```
```bash
npx supabase link --project-ref <your-project-ref>
```
```bash
npx supabase db push
```

   `db push` applies `supabase/migrations/*.sql`: tables, RLS policies, leaderboard/group functions and the trigger that creates a profile row for every new user.
3. Under **Project Settings → API**, copy the **Project URL** and the **anon** (or **publishable**) key. Both are public and go to Vercel in step 6. The service-role/secret key is never needed in the web app.

## 3. Configure Auth
Everyone starts as an anonymous user, so no account is needed to play. Signing in later *links* an email or Google identity to that same user, so their history carries over.

Under **Authentication** in the dashboard:

1. **Sign In / Providers**
   - Turn on **Allow anonymous sign-ins**.
   - Turn on **Allow manual linking**. Guests need it for "Continue with Google".
   - **Email**: enabled, **Confirm email** on, minimum password length **8**.
2. **URL Configuration**
   - **Site URL**: your production URL, e.g. `https://civillion.example`.
   - **Redirect URLs**: `https://civillion.example/account`. Add `http://localhost:5173/account` if you'll sign in from a dev server. For Vercel preview deployments you can add `https://*-<your-team>.vercel.app/account`.
3. **Emails / SMTP**: Supabase's built-in email sender is for testing only. It is heavily rate-limited and may only deliver to your own team's addresses. Before launch, set up **custom SMTP** (Resend, Postmark, Amazon SES, etc.). You can also restyle the **Magic Link**, **Confirm signup** and **Change email address** templates; the defaults work.
4. **Rate limits**: the defaults are fine. Anonymous sign-ins are capped per IP. If bots become a problem, Supabase can require CAPTCHA (Attack Protection); the client doesn't send a CAPTCHA token yet, so that needs a small code change first.

**Google (optional)**
1. In Google Cloud Console, open **APIs & Services**.
2. Configure the **OAuth consent screen**: External, app name "Civillion", your support email.
3. Create **Credentials → OAuth client ID** with type **Web application**. Set **Authorized JavaScript origins** to your site URL and **Authorized redirect URIs** to `https://<your-project-ref>.supabase.co/auth/v1/callback`.
4. Paste the client ID and secret into Supabase under **Authentication → Sign In / Providers → Google**, and enable it.

**Realtime (for online party rooms)**: under **Realtime → Settings**, leave public channels allowed (if your project shows an option to allow only private channels, keep it off). Nothing else is needed. Rooms are public channels, so anyone who knows a live room's 4-letter code can join or watch it. That's fine for a party game, but it means rooms aren't private.

> `supabase/config.toml` holds the same auth settings for local development. `npx supabase config diff` and `npx supabase config push` can copy them to the hosted project. If you use them, **first edit `site_url` and `additional_redirect_urls`**, which point at localhost, and read the diff before confirming.

## 4. Set the function secrets
1. Copy `supabase/secrets.example.env` to `supabase/.env.secrets`. That file is gitignored, so never commit it.
2. Fill it in:
   - `DAILY_EPOCH`: the date from step 1.
   - `ALLOWED_ORIGINS`: `https://civillion.example`, plus `http://localhost:5173` if you test locally against production. Separate entries with commas.
   - Judge (optional): `ANTHROPIC_API_KEY` and `JUDGE_MODEL`. With either one blank, the judge stays off and unlisted answers simply score nothing. The judge only runs on answers the matcher rejects. Verdicts are cached per prompt, judge-approved answers score at most 30 points, and calls are capped per player per day (`JUDGE_PER_USER_DAILY`, default 30) and site-wide (`JUDGE_GLOBAL_DAILY`, default 2000).
3. Upload the secrets:

```bash
npx supabase secrets set --env-file supabase/.env.secrets
```

You don't set `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY`; hosted functions receive them automatically. If your project has legacy API keys turned off and the functions log a missing key, add a secret key from **Project Settings → API keys** as `CIVILLION_SERVICE_KEY`.

## 5. Deploy the Edge Functions
```bash
npm run functions:deploy
```
This does two things:
1. It rebuilds the content and copies the engine, server code and `content.json` into `supabase/functions/_shared/`. These files are generated and gitignored.
2. It runs `supabase functions deploy daily judge account --use-api --no-verify-jwt`. `--use-api` bundles on Supabase's side, so you don't need Docker. `--no-verify-jwt` is safe because each function checks the caller's session itself.

Re-run it whenever `content/`, `src/engine/` or `src/server/` changes, so the server scores with the same answer bank the site shows.

## 6. Deploy the web app on Vercel
1. In Vercel: **Add New → Project →** import the GitHub repo. `vercel.json` already sets the build command (`npm run build`), the output directory (`dist`), SPA rewrites and cache headers.
2. Under **Settings → Environment Variables**, set the following for Production (and for Preview if you want previews online):

   | Variable | Value |
   | --- | --- |
   | `VITE_SUPABASE_URL` | Project URL from step 2 |
   | `VITE_SUPABASE_ANON_KEY` | anon / publishable key from step 2 |
   | `VITE_DAILY_EPOCH` | the date from step 1 |
   | `VITE_SITE_URL` | `https://civillion.example` (used in share text) |

3. Set **Node.js Version** to 22 under Settings → General, then deploy.
4. Add your domain under **Settings → Domains**. If the final URL differs from what you used earlier, update the Supabase **Site URL** and **Redirect URLs**, `ALLOWED_ORIGINS`, and `VITE_SITE_URL`. Then redeploy.

## 7. Smoke test (5 minutes)
Use a private window on the production URL.
1. Play today's daily. In the browser's Network tab, no request to `/content/*.json` should appear until the results screen. After that, the review shows every answer.
2. **Leaderboards**: your row appears, marked "You", with the note that guests are only visible to themselves.
3. **Account**: enter your email and open the link. You land back on `/account`, signed in. Set a display name, and your score shows on the public leaderboard (check from another browser).
4. **Leaderboards → Private groups**: create a group. Join it with the code from another browser.
5. Reload mid-round. The daily resumes on the same prompt with the server's clock.
6. If the judge is on, type a valid answer that isn't on the list. Watch for it under **Edge Functions → judge → Logs**. Each verdict is stored in the `judge_cache` table.
7. **Account → Delete account**: the user disappears from **Authentication → Users**, and their rows are gone.
8. **Party → Online room**: create a room on one device and join it by code on another. Play a turn each and let a timer run out. Both screens show the lost-hard-hat screen, and the second device's Skip counts as "ready".

## 8. Running it
- **New content**: add prompts with `addedOn` set to **tomorrow (Eastern) or later**, and set `retiredOn` the same way. A date of today would reshuffle today's daily for anyone who hasn't played it yet. Then run `npm run content:validate`, push to GitHub (Vercel redeploys), and run `npm run functions:deploy`.
- **Reviewing the judge**: `judge_cache` lists every unlisted answer players tried, with the verdict, a tier and a reason. Use it as a queue for content additions. Set `reviewed = true` once you've handled a row.
- **Costs**: the free Supabase tier covers a small launch. Each daily player makes roughly 10–20 function calls. Every open party tab holds one Realtime connection, and each move is a few small messages. Check your plan's Realtime connection and message limits if parties get popular. The judge's spend is capped by the two daily limits above.
- **Backups**: daily results are the only data you can't regenerate. Supabase's paid plans include daily backups.

## Local backend (optional)
- **Official route** (needs Docker): `npx supabase start`, then `npm run content:build` and `npx supabase functions serve`. Point `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` at the values it prints.
- **Docker-free stack**, used by the tests: `npm run stack`. It starts Postgres 16, PostgREST, the Deno functions, a small auth stand-in and a Realtime stand-in (broadcast + presence, enough for party rooms) on port 54321. It needs the Postgres 16 server binaries plus `DENO_BIN` and `POSTGREST_BIN` pointing at Deno 2 and PostgREST 12 executables.
  - `npm run test:stack` runs the HTTP tests.
  - `npm run e2e:backend` runs the online Playwright suite.

## A known limit
Practice mode has to work offline, so the topic bundles in `/content/*.json` are public and include every answer. Server scoring prevents spoilers on the daily screen, score tampering and timer cheating. It does not stop someone from deliberately looking up the bank in another tab. Like Wordle, the leaderboard is honor-based.
