import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;
/** Online tests (npm run e2e:backend): the app built against the local stack (scripts/local-stack). */
const BACKEND = Boolean(process.env.E2E_BACKEND);
const BACKEND_PORT = 4174;
const desktop = { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } };
const phone = { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "off" },
  projects: [
    { name: "desktop", use: desktop, testIgnore: /\.backend\.spec\.ts$/ },
    { name: "phone", use: phone, testIgnore: /\.backend\.spec\.ts$/ },
    ...(BACKEND
      ? [
          { name: "backend-desktop", use: { ...desktop, baseURL: `http://localhost:${BACKEND_PORT}` }, testMatch: /\.backend\.spec\.ts$/ },
          { name: "backend-phone", use: { ...phone, baseURL: `http://localhost:${BACKEND_PORT}` }, testMatch: /\.backend\.spec\.ts$/ },
        ]
      : []),
  ],
  webServer: [
    { command: `npm run preview`, port: PORT, reuseExistingServer: !process.env.CI, timeout: 120_000 },
    ...(BACKEND
      ? [
          {
            command: "node_modules/.bin/tsx scripts/local-stack/stack.ts",
            // Let the stack stop Postgres, PostgREST and Deno itself (the default is SIGKILL).
            gracefulShutdown: { signal: "SIGTERM" as const, timeout: 10_000 },
            url: "http://127.0.0.1:54321/auth/v1/settings",
            env: { STACK_PORT: "54321", STACK_JWT_SECRET: "civillion-local-stack-e2e-only-not-a-secret" },
            reuseExistingServer: false,
            timeout: 180_000,
          },
          {
            command: `npx vite preview --outDir dist-backend --port ${BACKEND_PORT} --strictPort --bypass-lock`,
            port: BACKEND_PORT,
            reuseExistingServer: false,
            timeout: 120_000,
          },
        ]
      : []),
  ],
});
