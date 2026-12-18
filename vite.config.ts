import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// `npm run build:demo`: a self-contained copy for hosts without SPA rewrites or service workers.
const demo = process.env.VITE_DEMO === "1";

export default defineConfig({
  base: demo ? "./" : "/",
  plugins: [
    react(),
    VitePWA({
      disable: demo,
      registerType: "autoUpdate",
      injectRegister: "script-defer",
      includeAssets: ["icons/*.svg", "icons/*.png"],
      manifest: {
        name: "Civillion",
        short_name: "Civillion",
        description: "Name the rarest right answer. A daily civil engineering challenge.",
        theme_color: "#0e1621",
        background_color: "#0e1621",
        display: "standalone",
        start_url: "/",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Practice mode works offline: the shell and every topic bundle are precached.
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}", "content/*.json"],
        navigateFallback: "/index.html",
        // Take over the open page on first install so practice is offline-ready without a reload.
        // (vite-plugin-pwa only sets these itself when injectRegister is "auto".)
        clientsClaim: true,
        skipWaiting: true,
      },
    }),
  ],
  build: {
    target: "es2022",
    sourcemap: !demo,
    outDir: demo ? "dist-demo" : "dist",
    // The demo is inlined into one HTML file afterwards, so it must be one script.
    rollupOptions: demo ? { output: { inlineDynamicImports: true } } : undefined,
  },
});
