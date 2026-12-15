/** Build-time configuration (Vite env). Everything works with none of it set (offline, unranked). */
const env = import.meta.env;
/** Daily #1 (America/New_York). */
export const DAILY_EPOCH: string = env.VITE_DAILY_EPOCH || "2026-12-15";
export const SUPABASE_URL: string = env.VITE_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY: string = env.VITE_SUPABASE_ANON_KEY || "";
export const BACKEND_ENABLED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
/** Public URL used in share text. */
export const SITE_URL: string = env.VITE_SITE_URL || (typeof location !== "undefined" ? location.origin : "https://civillion.app");
