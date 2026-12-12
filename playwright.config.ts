import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:3000",
    reducedMotion: "no-preference",
  },
  projects: [
    { name: "mobile-sm", use: { viewport: { width: 375, height: 667 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3000",
    url: "http://127.0.0.1:3000/design",
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
