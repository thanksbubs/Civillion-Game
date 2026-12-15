/** Calendar helpers. Daily challenges roll over at midnight America/New_York. Keys are "YYYY-MM-DD". */
export const DAILY_TZ = "America/New_York";

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function fmt(tz: string): Intl.DateTimeFormat {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
    fmtCache.set(tz, f);
  }
  return f;
}

export function dateKey(at: Date | number = Date.now(), tz = DAILY_TZ): string {
  const parts = fmt(tz).formatToParts(typeof at === "number" ? new Date(at) : at);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export const isDateKey = (s: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s + "T00:00:00Z"));

const toUtc = (key: string): number => {
  const [y, m, d] = key.split("-").map(Number) as [number, number, number];
  return Date.UTC(y, m - 1, d);
};
const fromUtc = (t: number): string => new Date(t).toISOString().slice(0, 10);

export const addDays = (key: string, n: number): string => fromUtc(toUtc(key) + n * 86_400_000);
export const daysBetween = (from: string, to: string): number => Math.round((toUtc(to) - toUtc(from)) / 86_400_000);

/** Daily #1 is the epoch day. */
export const dailyNumber = (key: string, epoch: string): number => daysBetween(epoch, key) + 1;

/** Milliseconds until the next rollover in tz (first instant whose dateKey differs). */
export function msUntilNextDay(now: number = Date.now(), tz = DAILY_TZ): number {
  const today = dateKey(now, tz);
  let lo = now;
  let hi = now + 26 * 3_600_000;
  while (hi - lo > 1000) {
    const mid = Math.floor((lo + hi) / 2);
    if (dateKey(mid, tz) === today) lo = mid;
    else hi = mid;
  }
  return hi - now;
}
