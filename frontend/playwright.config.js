// Playwright configuration for restored frontend route smoke tests.
const { defineConfig } = require("@playwright/test")

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:4173",
    viewport: { width: 1440, height: 900 },
    headless: true,
    ignoreHTTPSErrors: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  webServer: {
    command: "node tests/static-server.js",
    url: "http://127.0.0.1:4173/login",
    reuseExistingServer: true,
    timeout: 30000
  }
})
