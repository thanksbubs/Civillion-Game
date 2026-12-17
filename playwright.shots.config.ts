import { defineConfig, devices } from "@playwright/test";

/**
 * Design screenshots (npm run shots): key screens and states at 390 and 1280 px, light and dark,
 * written to screenshots/<SHOTS_SET or "after">/ for before/after review. Not a test suite; nothing is asserted visually.
 */
const PORT = 4173;
const desktop = { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } };
const phone = { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

export default defineConfig({
  testDir: "tests/visual",
  timeout: 90_000,
  fullyParallel: true,
  reporter: "line",
  use: { baseURL: `http://localhost:${PORT}`, trace: "off", reducedMotion: "reduce" },
  projects: [
    { name: "1280-light", use: { ...desktop, colorScheme: "light" } },
    { name: "1280-dark", use: { ...desktop, colorScheme: "dark" } },
    { name: "390-light", use: { ...phone, colorScheme: "light" } },
    { name: "390-dark", use: { ...phone, colorScheme: "dark" } },
  ],
  webServer: [{ command: "npm run preview", port: PORT, reuseExistingServer: true, timeout: 120_000 }],
});
