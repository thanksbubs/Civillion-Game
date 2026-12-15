/**
 * POST /functions/v1/judge  { promptId, text }  ->  GuessResult
 * Second opinion for practice / FE rounds when the local matcher says "not on our list".
 * Off (always { kind: "none" }) unless ANTHROPIC_API_KEY and JUDGE_MODEL are set.
 */
import content from "../_shared/content.json" with { type: "json" };
import type { Prompt } from "../_shared/engine/types.ts";
import { dateKey } from "../_shared/engine/dates.ts";
import { SupabaseStore } from "../_shared/server/stores.ts";
import { judgeAnswer } from "../_shared/server/judge.ts";
import { callerId, corsHeaders, errorBody, judgeDeps, judgeEnabled, json, readBody, serviceClient } from "../_shared/http.ts";

const PROMPTS = new Map((content as unknown as { prompts: Prompt[] }).prompts.map((p) => [p.id, p]));

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
  if (req.method !== "POST") return json(req, errorBody("method", "POST only"), 405);
  try {
    const userId = await callerId(req);
    if (!userId) return json(req, errorBody("auth", "Sign-in session required"), 401);
    if (!judgeEnabled()) return json(req, { kind: "none", disabled: true });
    let body: { promptId?: unknown; text?: unknown };
    try {
      body = (await readBody(req)) as typeof body;
    } catch {
      return json(req, errorBody("bad_request", "Invalid JSON body"), 400);
    }
    const prompt = typeof body.promptId === "string" ? PROMPTS.get(body.promptId) : undefined;
    if (!prompt || typeof body.text !== "string") return json(req, errorBody("bad_request", "Unknown prompt"), 400);
    const store = new SupabaseStore(serviceClient());
    const j = await judgeAnswer(judgeDeps(store), userId, prompt, body.text.slice(0, 80), dateKey());
    return json(req, j.kind === "match" ? { kind: "match", name: j.name, tier: j.tier, judged: true } : { kind: "none" });
  } catch (e) {
    console.error("judge failed", e);
    return json(req, { kind: "none" });
  }
});
