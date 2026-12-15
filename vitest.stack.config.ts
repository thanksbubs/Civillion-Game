import { defineConfig } from "vitest/config";

/** Integration tests against the local stack (Postgres + PostgREST + Deno functions): npm run test:stack */
export default defineConfig({
  test: {
    include: ["tests/stack/**/*.test.ts"],
    environment: "node",
    testTimeout: 30000,
    hookTimeout: 180000,
    fileParallelism: false,
  },
});
