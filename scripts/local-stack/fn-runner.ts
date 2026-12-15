/**
 * Local stack only: serves every Edge Function from one Deno process, routed by path (/daily, /judge, ...).
 * Each function module calls Deno.serve(handler) at import time; we capture those handlers.
 */
const handlers = new Map<string, (req: Request) => Response | Promise<Response>>();
let current = "";
const realServe = Deno.serve.bind(Deno);
(Deno as unknown as { serve: unknown }).serve = (h: (req: Request) => Response | Promise<Response>) => {
  handlers.set(current, h);
  return { finished: Promise.resolve(), shutdown: async () => {}, ref() {}, unref() {}, addr: null };
};

for (const name of ["daily", "judge", "account"]) {
  current = name;
  await import(`../../supabase/functions/${name}/index.ts`);
}

realServe({ port: Number(Deno.env.get("FN_PORT") ?? 8000), hostname: "127.0.0.1", onListen() {} }, (req) => {
  const name = new URL(req.url).pathname.replace(/^\/+/, "").split("/")[0] ?? "";
  const h = handlers.get(name);
  return h ? h(req) : new Response(JSON.stringify({ error: { code: "not_found", message: name } }), { status: 404 });
});
