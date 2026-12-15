/**
 * Builds the app into dist-backend/ wired to the local stack (port 54321), for the online browser tests:
 *   npm run e2e:backend
 */
import { spawnSync } from "node:child_process";
import { E2E_JWT_SECRET, E2E_STACK_PORT, stackKeys } from "./stack.ts";

const r = spawnSync("npx", ["vite", "build", "--outDir", "dist-backend", "--emptyOutDir"], {
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_SUPABASE_URL: `http://127.0.0.1:${E2E_STACK_PORT}`,
    VITE_SUPABASE_ANON_KEY: stackKeys(E2E_JWT_SECRET).anonKey,
  },
});
process.exit(r.status ?? 1);
