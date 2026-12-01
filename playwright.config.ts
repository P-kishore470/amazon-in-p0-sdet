import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();

const browserName = (process.env.BROWSER ?? "chromium").toLowerCase();
const browserProjects = {
  chromium: { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  firefox: { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  webkit: { name: "webkit", use: { ...devices["Desktop Safari"] } },
} as const;
if (!(browserName in browserProjects)) throw new Error("BROWSER must be chromium, firefox, or webkit.");

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 60000,
  expect: { timeout: 15000 },
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  use: {
    baseURL: process.env.BASE_URL ?? "https://www.amazon.in",
    headless: (process.env.HEADLESS ?? "true").toLowerCase() !== "false",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 15000,
    navigationTimeout: 30000
  },
  projects: [browserProjects[browserName as keyof typeof browserProjects]]
});