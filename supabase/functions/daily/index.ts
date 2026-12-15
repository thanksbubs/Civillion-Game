/**
 * POST /functions/v1/daily  { action: "start" | "open" | "guess" | "miss" | "finish" | "reveal", ... }
 * Server-scored daily: the client never receives answers before it finishes. See src/server/daily.ts.
 */
import content from "../_shared/content.json" with { type: "json" };
import { DailyError, handleDaily, parseDailyRequest, type DailyContent } from "../_shared/server/daily.ts";
import { SupabaseStore } from "../_shared/server/stores.ts";
import { callerId, corsHeaders, errorBody, judgeDeps, judgeEnabled, judgeFn, json, readBody, serviceClient } from "../_shared/http.ts";

const EPOCH = Deno.env.get("DAILY_EPOCH") || "2026-12-15";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
  if (req.method !== "POST") return json(req, errorBody("method", "POST only"), 405);
  try {
    const userId = await callerId(req);
    if (!userId) return json(req, errorBody("auth", "Sign-in session required"), 401);
    let body: unknown;
    try {
      body = await readBody(req);
    } catch {
      return json(req, errorBody("bad_request", "Invalid JSON body"), 400);
    }
    const request = parseDailyRequest(body);
    const store = new SupabaseStore(serviceClient());
    const out = await handleDaily(
      {
        store,
        content: content as unknown as DailyContent,
        epoch: EPOCH,
        now: Date.now,
        ...(judgeEnabled() ? { judge: judgeFn(judgeDeps(store)) } : {}),
      },
      userId,
      request,
    );
    return json(req, out);
  } catch (e) {
    if (e instanceof DailyError) return json(req, errorBody(e.code, e.message), e.status);
    console.error("daily failed", e);
    return json(req, errorBody("server", "Something went wrong"), 500);
  }
});
