import { PageStage } from "../components/PageStage.tsx";
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { BACKEND_ENABLED } from "../lib/config.ts";
import { getSupabase, invoke } from "../lib/supabase.ts";
import { pushDisplayName, syncNow } from "../lib/sync.ts";
import { startAccount, useAccount } from "../state/account.ts";
import { useSettings } from "../state/settings.ts";

const redirectTo = () => `${location.origin}/account`;

function authMessage(e: unknown): string {
  const err = e as { message?: string; code?: string; status?: number };
  const m = err?.message ?? "";
  if (err?.code === "invalid_credentials" || /Invalid login credentials/i.test(m))
    return "That email and password don’t match.";
  if (/rate limit|too many/i.test(m) || err?.status === 429) return "Too many attempts. Wait a minute and try again.";
  if (/fetch|network/i.test(m)) return "Couldn’t reach the server. Check your connection.";
  if (/password/i.test(m) && /least|short|weak/i.test(m)) return "Use a password of at least 8 characters.";
  return m || "Something went wrong. Try again.";
}

const alreadyExists = (e: unknown) => {
  const err = e as { message?: string; code?: string };
  return (
    /email_exists|identity_already_exists|user_already_exists/.test(err?.code ?? "") ||
    /already (been )?(registered|exists|linked)/i.test(err?.message ?? "")
  );
};

export function Account() {
  useEffect(() => {
    void startAccount();
  }, []);
  if (!BACKEND_ENABLED)
    return (
      <PageStage title="Account" narrow>
        <div className="card center stack">
          <p className="muted">This copy of Civillion runs offline only. Your stats are saved on this device.</p>
          <Link className="btn btn-primary" to="/">
            Back home
          </Link>
        </div>
      </PageStage>
    );
  return <AccountOnline />;
}

function AccountOnline() {
  const status = useAccount((s) => s.status);
  const user = useAccount((s) => s.user);
  const [urlError] = useState(() => {
    const p = new URLSearchParams(location.search + "&" + location.hash.replace(/^#/, ""));
    return p.get("error_description");
  });
  if (status !== "ready")
    return (
      <PageStage title="Account" narrow>
        <p className="muted" aria-live="polite">
          Loading…
        </p>
      </PageStage>
    );
  return (
    <PageStage title="Account" lede="Sign in to keep your streak and appear on leaderboards." narrow>
      <div className="stack">
        {urlError && (
          <p className="card" role="alert">
            Sign-in didn’t complete: {urlError}
          </p>
        )}
        {user && !user.anonymous ? <SignedIn /> : <SignIn guest={Boolean(user)} />}
        <DisplayName />
      </div>
    </PageStage>
  );
}

function SignIn({ guest }: { guest: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [usePw, setUsePw] = useState(false);
  const [msg, setMsg] = useState<{ text: string; error?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<string>) => {
    setBusy(true);
    setMsg(null);
    try {
      setMsg({ text: await fn() });
    } catch (e) {
      setMsg({ text: authMessage(e), error: true });
    } finally {
      setBusy(false);
    }
  };

  const magic = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      const c = await getSupabase();
      if (guest) {
        // Attach the email to this guest account so its history and streak carry over.
        const { error } = await c.auth.updateUser({ email }, { emailRedirectTo: redirectTo() });
        if (!error) return `Check ${email} for a confirmation link. Your guest history stays with you.`;
        if (!alreadyExists(error)) throw error;
      }
      const { error } = await c.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: redirectTo(), shouldCreateUser: true },
      });
      if (error) throw error;
      return `Check ${email} for a sign-in link.`;
    });
  };

  const signInPw = () =>
    void run(async () => {
      const c = await getSupabase();
      const { error } = await c.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await syncNow().catch(() => {});
      return "Signed in.";
    });

  const createPw = () =>
    void run(async () => {
      if (password.length < 8) throw new Error("Use a password of at least 8 characters.");
      const c = await getSupabase();
      if (guest) {
        const { data, error } = await c.auth.updateUser({ email, password }, { emailRedirectTo: redirectTo() });
        if (error) {
          if (alreadyExists(error)) throw new Error("That email already has an account. Sign in instead.");
          throw error;
        }
        return data.user?.is_anonymous === false
          ? "Account created. Your guest history came with you."
          : `Check ${email} to confirm your account. Your guest history stays with you.`;
      }
      const { data, error } = await c.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo() } });
      if (error) throw error;
      return data.session ? "Account created." : `Check ${email} to confirm your account.`;
    });

  const google = () =>
    void run(async () => {
      const c = await getSupabase();
      if (guest) {
        const { error } = await c.auth.linkIdentity({ provider: "google", options: { redirectTo: redirectTo() } });
        if (!error) return "Opening Google…";
        if (!alreadyExists(error)) throw error;
      }
      const { error } = await c.auth.signInWithOAuth({ provider: "google", options: { redirectTo: redirectTo() } });
      if (error) throw error;
      return "Opening Google…";
    });

  return (
    <section className="card stack" aria-labelledby="signin-h">
      <h2 id="signin-h">{guest ? "Save your progress" : "Sign in"}</h2>
      <p className="muted small">
        {guest
          ? "You’re playing as a guest. Add an email or Google account to keep your streak on every device and appear on the leaderboards. Your history comes with you."
          : "Play without an account, or sign in to keep your streak on every device and appear on the leaderboards."}
      </p>
      <button type="button" className="btn btn-block" onClick={google} disabled={busy}>
        <GoogleMark /> Continue with Google
      </button>
      <div className="or" aria-hidden="true">
        <span>or</span>
      </div>
      <form className="stack" onSubmit={usePw ? (e) => (e.preventDefault(), signInPw()) : magic}>
        <label>
          <span className="legend">Email</span>
          <input
            className="input"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
          />
        </label>
        {usePw && (
          <label>
            <span className="legend">Password</span>
            <input
              className="input"
              type="password"
              autoComplete="current-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        )}
        {usePw ? (
          <div className="row">
            <button className="btn btn-primary grow" disabled={busy}>
              Sign in
            </button>
            <button type="button" className="btn grow" onClick={createPw} disabled={busy || !email}>
              Create account
            </button>
          </div>
        ) : (
          <button className="btn btn-primary btn-block" disabled={busy}>
            Email me a sign-in link
          </button>
        )}
        <button type="button" className="link-btn small" onClick={() => (setUsePw(!usePw), setMsg(null))}>
          {usePw ? "Use a sign-in link instead" : "Use a password instead"}
        </button>
      </form>
      <p className="small" role={msg?.error ? "alert" : "status"} aria-live="polite">
        {msg?.text}
      </p>
    </section>
  );
}

function SignedIn() {
  const user = useAccount((s) => s.user)!;
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const signOut = async () => {
    setBusy(true);
    const c = await getSupabase();
    await c.auth.signOut({ scope: "local" });
    setBusy(false);
  };

  const del = async () => {
    if (
      !confirm(
        "Delete your account? Your leaderboard results, groups and saved stats are removed for good. Stats on this device stay until you reset them.",
      )
    )
      return;
    setBusy(true);
    setMsg("");
    try {
      const c = await getSupabase();
      await invoke(c, "account", { action: "delete" });
      await c.auth.signOut({ scope: "local" });
    } catch (e) {
      setMsg(authMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const via = user.providers.filter((p) => p !== "anonymous");
  return (
    <section className="card stack" aria-labelledby="acct-h">
      <h2 id="acct-h">Signed in</h2>
      <p>
        <strong>{user.email ?? "Google account"}</strong>
        {via.length > 0 && (
          <span className="muted small">
            {" "}
            · via {via.map((p) => (p === "email" ? "email" : p[0]!.toUpperCase() + p.slice(1))).join(", ")}
          </span>
        )}
      </p>
      <p className="small muted">Your daily results, streaks and stats are saved to this account.</p>
      <div className="row">
        <button type="button" className="btn" onClick={() => void signOut()} disabled={busy}>
          Sign out
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => void del()} disabled={busy}>
          Delete account
        </button>
      </div>
      <p className="small" role="alert">
        {msg}
      </p>
    </section>
  );
}

function DisplayName() {
  const name = useSettings((s) => s.playerName);
  const set = useSettings((s) => s.set);
  const user = useAccount((s) => s.user);
  const [state, setState] = useState<"" | "saved" | "error">("");
  const save = () =>
    void pushDisplayName(name)
      .then(() => setState("saved"))
      .catch(() => setState("error"));
  return (
    <section className="card stack" aria-labelledby="dn-h">
      <h2 id="dn-h">Display name</h2>
      <label className="legend" htmlFor="dn-input">
        Shown next to your score on leaderboards and to other players in party rooms
      </label>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <div className="grow">
          <input
            id="dn-input"
            className="input"
            maxLength={20}
            value={name}
            autoComplete="nickname"
            onChange={(e) => {
              setState("");
              set({ playerName: e.target.value.replace(/[^\p{L}\p{N} ._-]/gu, "") });
            }}
          />
        </div>
        <button className="btn" disabled={!user}>
          Save
        </button>
      </form>
      <p className="small muted" role="status" aria-live="polite">
        {state === "saved"
          ? "Saved."
          : state === "error"
            ? "Couldn’t save. Names need 2–20 letters or numbers."
            : user
              ? "Leave it blank to appear as “Engineer” plus a code."
              : "Saved on this device. Play a daily or sign in to use it on leaderboards."}
      </p>
    </section>
  );
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.7 17.7 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.5 5.8c4.4-4 6.8-10 6.8-17.2z"
      />
      <path
        fill="#FBBC05"
        d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.8-6A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.7l7.9-6z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6C6.6 42.6 14.6 48 24 48z"
      />
    </svg>
  );
}
