/**
 * The Supabase client, loaded on demand so it stays out of the first-load bundle.
 * Everything here is a no-op when the app is built without VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { BACKEND_ENABLED, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config.ts";

export const AUTH_STORAGE_KEY = "civillion:auth";

let clientP: Promise<SupabaseClient> | null = null;

export function getSupabase(): Promise<SupabaseClient> {
  if (!BACKEND_ENABLED) return Promise.reject(new Error("Online features are not configured"));
  clientP ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        storageKey: AUTH_STORAGE_KEY,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "pkce",
      },
    }),
  );
  clientP.catch(() => (clientP = null));
  return clientP;
}

/** True if this browser already has a session (anonymous or not), without loading the client. */
export function hasStoredSession(): boolean {
  if (!BACKEND_ENABLED) return false;
  try {
    return Boolean(localStorage.getItem(AUTH_STORAGE_KEY));
  } catch {
    return false;
  }
}

/** True when the URL carries an auth redirect (magic link, OAuth, email confirmation). */
export function hasAuthRedirect(): boolean {
  if (typeof location === "undefined") return false;
  return /[?&#](code|access_token|error_description)=/.test(location.search + location.hash);
}

let anonP: Promise<SupabaseClient> | null = null;

/** The client with a session, signing in anonymously first if needed (play needs no account). */
export async function ensureSession(): Promise<SupabaseClient> {
  const c = await getSupabase();
  const { data } = await c.auth.getSession();
  if (data.session) return c;
  anonP ??= (async () => {
    const { error } = await c.auth.signInAnonymously();
    if (error) throw error;
    return c;
  })().finally(() => (anonP = null));
  return anonP;
}

export class BackendError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message);
  }
}

/** POST to an Edge Function; throws BackendError (status 0 = network). */
export async function invoke<T>(c: SupabaseClient, name: string, body: unknown): Promise<T> {
  const { data, error } = await c.functions.invoke(name, { body: body as Record<string, unknown> });
  if (!error) return data as T;
  const ctx = (error as { context?: unknown }).context;
  if (ctx instanceof Response) {
    let detail: { error?: { code?: string; message?: string } } = {};
    try {
      detail = (await ctx.json()) as typeof detail;
    } catch {
      /* not JSON */
    }
    throw new BackendError(detail.error?.message ?? `Request failed (${ctx.status})`, ctx.status, detail.error?.code ?? "http");
  }
  throw new BackendError(error.message || "Network error", 0, "network");
}
