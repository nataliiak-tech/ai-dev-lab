import { defineConfig, devices } from "@playwright/test";

const localURL = "http://127.0.0.1:3000";
const baseURL = process.env.SITE_URL || localURL;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  timeout: 20_000,
  expect: { timeout: 5_000 },
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    {
      name: "mobile-chromium",
      use: { ...devices["iPhone 13"], browserName: "chromium" },
    },
  ],
  webServer: process.env.SITE_URL
    ? undefined
    : {
        command: "pnpm dev --host 127.0.0.1",
        url: localURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
