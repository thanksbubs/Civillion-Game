/** Build-time configuration (Vite env). Everything works with none of it set (offline, unranked). */
const env = import.meta.env;
/** Daily #1 (America/New_York). */
export const DAILY_EPOCH: string = env.VITE_DAILY_EPOCH || "2026-12-15";
export const SUPABASE_URL: string = env.VITE_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY: string = env.VITE_SUPABASE_ANON_KEY || "";
export const BACKEND_ENABLED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
/** Self-contained demo build (`npm run build:demo`): relative paths, in-memory routing, no service worker. */
export const DEMO = env.VITE_DEMO === "1";
/** Public URL used in share text (none in the demo, whose origin is a sandbox). */
export const SITE_URL: string = env.VITE_SITE_URL || (DEMO || typeof location === "undefined" ? "" : location.origin);
