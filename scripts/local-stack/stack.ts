/**
 * A local, self-contained stand-in for a Supabase project, for integration tests and offline dev:
 *   Postgres (our migrations, real RLS)  +  PostgREST  +  the Deno Edge Functions  +  a small gateway that
 *   serves /rest/v1, /functions/v1, /realtime/v1 (broadcast + presence) and a minimal /auth/v1 (anonymous, email+password, refresh, magic-link stub).
 *
 * Needs on the machine: Postgres server binaries (PG_BIN, default: newest /usr/lib/postgresql/<v>/bin),
 * PostgREST (POSTGREST_BIN or `postgrest` on PATH) and Deno (DENO_BIN or `deno` on PATH).
 * The real Supabase CLI (`supabase start`) is the full-fidelity option; this exists because it needs Docker.
 *
 * CLI:  npm run stack   (prints VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY; Ctrl-C to stop)
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { createHmac, createHash, randomBytes, randomUUID } from "node:crypto";
import { chownSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, request as httpRequest, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { createServer as netServer } from "node:net";
import { attachRealtime, type RealtimeServer } from "./realtime.ts";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import postgres from "postgres";

const ROOT = resolve(import.meta.dirname, "../..");

/** API keys for a stack secret (deterministic, so a test build can embed the anon key). */
export function stackKeys(jwtSecret: string): { anonKey: string; serviceKey: string } {
  const exp = 4102444800; // 2100-01-01
  return {
    anonKey: signJwt({ role: "anon", iss: "civillion-local", exp }, jwtSecret),
    serviceKey: signJwt({ role: "service_role", iss: "civillion-local", exp }, jwtSecret),
  };
}

/** Not a secret: only for the throwaway local stack used by the browser tests. */
export const E2E_JWT_SECRET = "civillion-local-stack-e2e-only-not-a-secret";
export const E2E_STACK_PORT = 54321;

export interface StackOptions {
  jwtSecret?: string;
  /** Gateway port (default: a free port). */
  port?: number;
  epoch?: string;
  /** Extra environment for the Edge Functions. */
  fnEnv?: Record<string, string>;
  log?: boolean;
}

export interface Stack {
  url: string;
  anonKey: string;
  serviceKey: string;
  sql: postgres.Sql;
  /** Magic-link sign-in requests received by /auth/v1/otp. */
  magicLinks: { email: string; at: number }[];
  stop(): Promise<void>;
}

// ───────────────────────────────────────────── binaries

function which(cmd: string): string | null {
  const r = spawnSync("sh", ["-c", `command -v ${cmd}`], { encoding: "utf8" });
  return r.status === 0 ? r.stdout.trim() : null;
}

export function findBinaries(): { pgBin: string; postgrest: string; deno: string } | { missing: string[] } {
  let pgBin = process.env.PG_BIN ?? "";
  if (!pgBin && existsSync("/usr/lib/postgresql")) {
    const v = readdirSync("/usr/lib/postgresql").sort((a, b) => Number(b) - Number(a))[0];
    if (v) pgBin = `/usr/lib/postgresql/${v}/bin`;
  }
  if (!pgBin) {
    const pgc = which("pg_config");
    if (pgc) pgBin = spawnSync(pgc, ["--bindir"], { encoding: "utf8" }).stdout.trim();
  }
  const postgrest = process.env.POSTGREST_BIN || which("postgrest") || "";
  const deno = process.env.DENO_BIN || which("deno") || "";
  const missing = [
    !pgBin || !existsSync(join(pgBin, "initdb")) ? "Postgres server (set PG_BIN)" : "",
    !postgrest ? "PostgREST (set POSTGREST_BIN)" : "",
    !deno ? "Deno (set DENO_BIN)" : "",
  ].filter(Boolean);
  return missing.length ? { missing } : { pgBin, postgrest, deno };
}

const freePort = () =>
  new Promise<number>((res, rej) => {
    const s = netServer();
    s.unref();
    s.on("error", rej);
    s.listen(0, "127.0.0.1", () => {
      const p = (s.address() as { port: number }).port;
      s.close(() => res(p));
    });
  });

async function waitFor(what: string, fn: () => Promise<boolean>, ms = 30_000) {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    try {
      if (await fn()) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`local stack: ${what} did not start within ${ms / 1000}s`);
}

// ───────────────────────────────────────────── JWT (HS256)

const b64url = (b: Buffer | string) => Buffer.from(b).toString("base64url");
export function signJwt(claims: Record<string, unknown>, secret: string): string {
  const head = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64url(JSON.stringify(claims));
  const sig = createHmac("sha256", secret).update(`${head}.${body}`).digest("base64url");
  return `${head}.${body}.${sig}`;
}
function verifyJwt(token: string, secret: string): Record<string, unknown> | null {
  const [h, b, s] = token.split(".");
  if (!h || !b || !s) return null;
  if (createHmac("sha256", secret).update(`${h}.${b}`).digest("base64url") !== s) return null;
  const claims = JSON.parse(Buffer.from(b, "base64url").toString()) as Record<string, unknown>;
  if (typeof claims.exp === "number" && claims.exp * 1000 < Date.now()) return null;
  return claims;
}

// ───────────────────────────────────────────── stack

export async function startStack(opts: StackOptions = {}): Promise<Stack> {
  const bins = findBinaries();
  if ("missing" in bins) throw new Error(`local stack needs: ${bins.missing.join(", ")}`);
  const log = opts.log ? (m: string) => console.log(`[stack] ${m}`) : () => {};
  const procs: ChildProcess[] = [];
  const dir = mkdtempSync(join(tmpdir(), "civillion-stack-"));
  const asRoot = process.getuid?.() === 0;
  // Postgres refuses to run as root: run it as nobody when we are root.
  const pgCmd = (bin: string, args: string[]) =>
    asRoot
      ? ["setpriv", ["--reuid=nobody", "--regid=nogroup", "--clear-groups", join(bins.pgBin, bin), ...args]] as const
      : [join(bins.pgBin, bin), args] as const;
  if (asRoot) chownSync(dir, 65534, 65534);

  const pgPort = await freePort();
  const restPort = await freePort();
  const fnPort = await freePort();
  const gwPort = opts.port ?? (await freePort());
  const url = `http://127.0.0.1:${gwPort}`;
  const jwtSecret = opts.jwtSecret ?? process.env.STACK_JWT_SECRET ?? randomBytes(32).toString("hex");
  const { anonKey, serviceKey } = stackKeys(jwtSecret);

  let sql: postgres.Sql | null = null;
  let gateway: Server | null = null;
  let realtime: RealtimeServer | null = null;
  const stop = async () => {
    realtime?.close();
    await new Promise<void>((r) => (gateway ? gateway.close(() => r()) : r()));
    gateway?.closeAllConnections();
    await sql?.end({ timeout: 2 }).catch(() => {});
    for (const p of procs.reverse()) if (p.exitCode === null) p.kill("SIGTERM");
    // SIGTERM is Postgres's "smart" shutdown; SIGINT ("fast") doesn't wait for clients. Give it a moment.
    const pg = procs.find((p) => p.spawnargs.some((a) => a.endsWith("/postgres")));
    if (pg && pg.exitCode === null) {
      pg.kill("SIGINT");
      await new Promise<void>((r) => {
        const t = setTimeout(() => (pg.kill("SIGKILL"), r()), 5000);
        pg.once("exit", () => (clearTimeout(t), r()));
      });
    }
    rmSync(dir, { recursive: true, force: true });
  };

  try {
    // 1. Postgres
    {
      const [cmd, args] = pgCmd("initdb", ["-D", join(dir, "data"), "-U", "postgres", "--auth=trust", "-E", "UTF8", "--locale=C.UTF-8"]);
      const r = spawnSync(cmd, [...args], { encoding: "utf8" });
      if (r.status !== 0) throw new Error(`initdb failed: ${r.stderr}`);
      // A direct child (not pg_ctl's daemon) so it shares our process group and dies with us.
      const [c2, a2] = pgCmd("postgres", [
        "-D", join(dir, "data"), "-p", String(pgPort), "-k", dir,
        "-c", "listen_addresses=127.0.0.1", "-c", "fsync=off", "-c", "timezone=UTC",
      ]);
      const pg = spawn(c2, [...a2], { stdio: opts.log ? ["ignore", "ignore", "inherit"] : "ignore" });
      procs.push(pg);
      await waitFor("Postgres", async () => {
        if (pg.exitCode !== null) throw new Error("postgres exited");
        const r = spawnSync(join(bins.pgBin, "pg_isready"), ["-h", "127.0.0.1", "-p", String(pgPort)]);
        return r.status === 0;
      });
      log(`postgres on ${pgPort}`);
    }
    sql = postgres({ host: "127.0.0.1", port: pgPort, user: "postgres", database: "postgres", onnotice: () => {} });
    await sql.unsafe(readFileSync(join(ROOT, "scripts/local-stack/supabase-stub.sql"), "utf8")).simple();
    const migDir = join(ROOT, "supabase/migrations");
    for (const f of readdirSync(migDir).filter((f) => f.endsWith(".sql")).sort())
      await sql.unsafe(readFileSync(join(migDir, f), "utf8")).simple();
    log("migrations applied");

    // 2. PostgREST
    const conf = join(dir, "postgrest.conf");
    writeFileSync(
      conf,
      [
        `db-uri = "postgres://authenticator:authenticator@127.0.0.1:${pgPort}/postgres"`,
        `db-schemas = "public"`,
        `db-anon-role = "anon"`,
        `jwt-secret = "${jwtSecret}"`,
        `server-host = "127.0.0.1"`,
        `server-port = ${restPort}`,
        `db-pool = 10`,
        `log-level = "error"`,
      ].join("\n"),
    );
    const rest = spawn(bins.postgrest, [conf], { stdio: opts.log ? "inherit" : "ignore" });
    procs.push(rest);
    await waitFor("PostgREST", async () => (await fetch(`http://127.0.0.1:${restPort}/`)).ok);
    log(`postgrest on ${restPort}`);

    // 3. Edge Functions (Deno)
    const fn = spawn(
      bins.deno,
      [
        "run", "--allow-net", "--allow-env", "--allow-read",
        "--config", join(ROOT, "supabase/functions/daily/deno.json"),
        join(ROOT, "scripts/local-stack/fn-runner.ts"),
      ],
      {
        cwd: ROOT,
        stdio: opts.log ? "inherit" : ["ignore", "ignore", "inherit"],
        env: {
          ...process.env,
          DENO_NO_UPDATE_CHECK: "1",
          FN_PORT: String(fnPort),
          SUPABASE_URL: url,
          SUPABASE_SERVICE_ROLE_KEY: serviceKey,
          DAILY_EPOCH: opts.epoch ?? process.env.DAILY_EPOCH ?? "2026-12-15",
          ...opts.fnEnv,
        },
      },
    );
    procs.push(fn);
    await waitFor(
      "Edge Functions",
      async () => (await fetch(`http://127.0.0.1:${fnPort}/daily`, { method: "OPTIONS" })).status === 204,
      120_000,
    );
    log(`functions on ${fnPort}`);

    // 4. Gateway + auth
    const magicLinks: Stack["magicLinks"] = [];
    const refresh = new Map<string, string>();
    const db = sql;
    type UserRow = { id: string; email: string | null; is_anonymous: boolean; created_at: Date; updated_at: Date; raw_user_meta_data: Record<string, unknown> };
    const userJson = (u: UserRow) => ({
      id: u.id,
      aud: "authenticated",
      role: "authenticated",
      email: u.email ?? "",
      phone: "",
      is_anonymous: u.is_anonymous,
      app_metadata: { provider: u.is_anonymous ? "anonymous" : "email", providers: u.is_anonymous ? [] : ["email"] },
      user_metadata: u.raw_user_meta_data ?? {},
      identities: [],
      created_at: u.created_at.toISOString(),
      updated_at: u.updated_at.toISOString(),
    });
    const session = (u: UserRow) => {
      const now = Math.floor(Date.now() / 1000);
      const rt = randomBytes(16).toString("hex");
      refresh.set(rt, u.id);
      return {
        access_token: signJwt(
          { sub: u.id, aud: "authenticated", role: "authenticated", email: u.email ?? "", is_anonymous: u.is_anonymous, iat: now, exp: now + 3600, session_id: randomUUID() },
          jwtSecret,
        ),
        token_type: "bearer",
        expires_in: 3600,
        expires_at: now + 3600,
        refresh_token: rt,
        user: userJson(u),
      };
    };
    const hash = (pw: string) => createHash("sha256").update(pw).digest("hex");
    const getUser = async (id: string) => (await db<UserRow[]>`select * from auth.users where id = ${id}`)[0];
    const bearerUser = (req: IncomingMessage) => {
      const t = (req.headers.authorization ?? "").replace(/^Bearer\s+/i, "");
      const c = verifyJwt(t, jwtSecret);
      return c && c.role === "authenticated" && typeof c.sub === "string" ? c.sub : null;
    };
    const readJson = async (req: IncomingMessage) => {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      const s = Buffer.concat(chunks).toString();
      return s ? (JSON.parse(s) as Record<string, unknown>) : {};
    };
    const send = (res: ServerResponse, status: number, body?: unknown) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(body === undefined ? "" : JSON.stringify(body));
    };
    const authErr = (res: ServerResponse, status: number, msg: string, code = "invalid_request") =>
      send(res, status, { code: status, error_code: code, msg, message: msg });

    async function auth(req: IncomingMessage, res: ServerResponse, path: string, q: URLSearchParams) {
      const m = req.method ?? "GET";
      if (path === "/settings") {
        return send(res, 200, { external: { email: true, google: true, anonymous_users: true }, disable_signup: false, mailer_autoconfirm: true });
      }
      if (path === "/signup" && m === "POST") {
        const b = await readJson(req);
        const email = typeof b.email === "string" ? b.email.toLowerCase() : null;
        const pw = typeof b.password === "string" ? b.password : null;
        if (email && (await db`select 1 from auth.users where email = ${email}`).length)
          return authErr(res, 422, "User already registered", "user_already_exists");
        const [u] = await db<UserRow[]>`insert into auth.users (email, encrypted_password, is_anonymous)
          values (${email}, ${pw ? hash(pw) : null}, ${!email}) returning *`;
        return send(res, 200, session(u!));
      }
      if (path === "/token" && m === "POST") {
        const b = await readJson(req);
        const grant = q.get("grant_type");
        if (grant === "refresh_token") {
          const id = refresh.get(String(b.refresh_token));
          const u = id && (await getUser(id));
          if (!u) return authErr(res, 400, "Invalid Refresh Token", "refresh_token_not_found");
          refresh.delete(String(b.refresh_token));
          return send(res, 200, session(u));
        }
        if (grant === "password") {
          const [u] = await db<UserRow[]>`select * from auth.users where email = ${String(b.email).toLowerCase()}
            and encrypted_password = ${hash(String(b.password))}`;
          if (!u) return authErr(res, 400, "Invalid login credentials", "invalid_credentials");
          return send(res, 200, session(u));
        }
        return authErr(res, 400, "unsupported grant");
      }
      if (path === "/user") {
        const id = bearerUser(req);
        const u = id && (await getUser(id));
        if (!u) return authErr(res, 401, "invalid JWT", "bad_jwt");
        if (m === "GET") return send(res, 200, userJson(u));
        if (m === "PUT") {
          const b = await readJson(req);
          const email = typeof b.email === "string" ? b.email.toLowerCase() : u.email;
          const pw = typeof b.password === "string" ? hash(b.password) : null;
          const data = b.data && typeof b.data === "object" ? b.data : {};
          const [nu] = await db<UserRow[]>`update auth.users set email = ${email},
            encrypted_password = coalesce(${pw}, encrypted_password),
            is_anonymous = ${email ? false : u.is_anonymous},
            raw_user_meta_data = raw_user_meta_data || ${db.json(data as postgres.JSONValue)},
            updated_at = now() where id = ${u.id} returning *`;
          return send(res, 200, userJson(nu!));
        }
      }
      if (path === "/otp" && m === "POST") {
        const b = await readJson(req);
        if (typeof b.email === "string") magicLinks.push({ email: b.email, at: Date.now() });
        return send(res, 200, {});
      }
      const admin = /^\/admin\/users\/([0-9a-f-]{36})$/.exec(path);
      if (admin) {
        const t = (req.headers.authorization ?? "").replace(/^Bearer\s+/i, "");
        if (verifyJwt(t, jwtSecret)?.role !== "service_role") return authErr(res, 403, "service role required", "not_admin");
        const u = await getUser(admin[1]!);
        if (!u) return authErr(res, 404, "User not found", "user_not_found");
        if (m === "DELETE") await db`delete from auth.users where id = ${u.id}`;
        return send(res, 200, userJson(u));
      }
      if (path === "/logout") return send(res, 204);
      if (path === "/authorize") return authErr(res, 400, "OAuth providers are not available in the local stack");
      return authErr(res, 404, `local stack: no auth route ${m} ${path}`, "not_found");
    }

    const proxy = (req: IncomingMessage, res: ServerResponse, port: number, path: string, extra: Record<string, string> = {}) => {
      const headers = { ...req.headers, ...extra, host: `127.0.0.1:${port}` };
      if (!headers.authorization && typeof req.headers.apikey === "string") headers.authorization = `Bearer ${req.headers.apikey}`;
      const p = httpRequest({ host: "127.0.0.1", port, path, method: req.method, headers }, (up) => {
        const h = { ...up.headers };
        delete h["access-control-allow-origin"];
        res.writeHead(up.statusCode ?? 502, h);
        up.pipe(res);
      });
      p.on("error", (e) => send(res, 502, { message: String(e) }));
      req.pipe(p);
    };

    gateway = createServer((req, res) => {
      res.setHeader("Access-Control-Allow-Origin", req.headers.origin ?? "*");
      res.setHeader(
        "Access-Control-Allow-Headers",
        "authorization, apikey, content-type, x-client-info, prefer, range, accept-profile, content-profile, x-supabase-api-version, x-retry-count",
      );
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
      res.setHeader("Access-Control-Expose-Headers", "content-range, x-supabase-api-version");
      if (req.method === "OPTIONS") return send(res, 204);
      const u = new URL(req.url ?? "/", url);
      if (u.pathname.startsWith("/rest/v1/")) return proxy(req, res, restPort, u.pathname.slice(8) + u.search);
      if (u.pathname.startsWith("/functions/v1/")) return proxy(req, res, fnPort, u.pathname.slice(13) + u.search);
      if (u.pathname.startsWith("/auth/v1/"))
        return void auth(req, res, u.pathname.slice(8), u.searchParams).catch((e) => authErr(res, 500, String(e)));
      if (u.pathname === "/stack/magic-links") return send(res, 200, magicLinks);
      send(res, 404, { message: "not found" });
    });
    realtime = attachRealtime(gateway);
    await new Promise<void>((r) => gateway!.listen(gwPort, "127.0.0.1", r));
    log(`gateway on ${url}`);
    return { url, anonKey, serviceKey, sql, magicLinks, stop };
  } catch (e) {
    await stop();
    throw e;
  }
}

// CLI
if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  const s = await startStack({ port: Number(process.env.STACK_PORT) || 54321, log: true });
  console.log(`\nLocal stack ready. Build or run the app with:\n  VITE_SUPABASE_URL=${s.url}\n  VITE_SUPABASE_ANON_KEY=${s.anonKey}\n`);
  const bye = () => void s.stop().then(() => process.exit(0));
  process.on("SIGINT", bye);
  process.on("SIGTERM", bye);
  process.on("SIGHUP", bye);
}
