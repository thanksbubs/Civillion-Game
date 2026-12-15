/** Who is signed in. Mirrors Supabase auth; not persisted (supabase-js persists the session itself). */
import { create } from "zustand";
import { BACKEND_ENABLED } from "../lib/config.ts";
import { getSupabase, hasAuthRedirect, hasStoredSession } from "../lib/supabase.ts";

export interface AccountUser {
  id: string;
  email: string | null;
  anonymous: boolean;
  providers: string[];
}

export type AccountStatus = "off" | "idle" | "loading" | "ready";

interface AccountState {
  status: AccountStatus;
  user: AccountUser | null;
  /** Display name stored on the server profile. */
  profileName: string | null;
  setUser: (u: AccountUser | null) => void;
  setProfileName: (n: string | null) => void;
}

export const useAccount = create<AccountState>()((set) => ({
  status: BACKEND_ENABLED ? "idle" : "off",
  user: null,
  profileName: null,
  setUser: (user) => set({ user, status: "ready" }),
  setProfileName: (profileName) => set({ profileName }),
}));

interface RawUser {
  id: string;
  email?: string | null;
  is_anonymous?: boolean;
  app_metadata?: { providers?: string[] };
}
const toUser = (u: RawUser | null | undefined): AccountUser | null =>
  u
    ? {
        id: u.id,
        email: u.email || null,
        anonymous: Boolean(u.is_anonymous),
        providers: u.app_metadata?.providers ?? [],
      }
    : null;

let started = false;
const listeners = new Set<(u: AccountUser | null) => void>();
/** Called whenever the signed-in user changes (used by stats sync). */
export const onUserChange = (fn: (u: AccountUser | null) => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** Load the client and follow auth changes. Cheap to call repeatedly. */
export async function startAccount(): Promise<void> {
  if (!BACKEND_ENABLED || started) return;
  started = true;
  useAccount.setState({ status: "loading" });
  try {
    const c = await getSupabase();
    let last: string | null = null;
    c.auth.onAuthStateChange((_event, session) => {
      const u = toUser(session?.user as RawUser | undefined);
      useAccount.getState().setUser(u);
      const key = u ? `${u.id}|${u.anonymous}` : null;
      if (key !== last) {
        last = key;
        // Outside the auth callback (supabase-js holds a lock while it runs).
        setTimeout(() => listeners.forEach((fn) => fn(u)), 0);
      }
    });
    const { data } = await c.auth.getSession();
    useAccount.getState().setUser(toUser(data.session?.user as RawUser | undefined));
  } catch {
    started = false;
    useAccount.setState({ status: "idle" });
  }
}

/** Start auth early only when it matters: an existing session, or an auth redirect to finish. */
export function startAccountIfNeeded(): void {
  if (hasAuthRedirect()) void startAccount();
  else if (hasStoredSession()) {
    const run = () => void startAccount();
    if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 4000 });
    else setTimeout(run, 1500);
  }
}
