/**
 * POST /functions/v1/account  { action: "delete" }
 * Deletes the caller's account and, through foreign-key cascades, every row about them.
 */
import { callerId, corsHeaders, errorBody, json, readBody, serviceClient } from "../_shared/http.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
  if (req.method !== "POST") return json(req, errorBody("method", "POST only"), 405);
  const userId = await callerId(req);
  if (!userId) return json(req, errorBody("auth", "Sign-in session required"), 401);
  const body = (await readBody(req).catch(() => ({}))) as { action?: unknown };
  if (body.action !== "delete") return json(req, errorBody("bad_request", "Unknown action"), 400);
  const { error } = await serviceClient().auth.admin.deleteUser(userId);
  if (error) {
    console.error("delete user failed", error);
    return json(req, errorBody("server", "Couldn't delete the account"), 500);
  }
  await serviceClient().from("judge_usage").delete().eq("user_id", userId);
  return json(req, { ok: true });
});
