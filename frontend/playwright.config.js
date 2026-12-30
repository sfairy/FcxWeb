// Playwright configuration for restored frontend route smoke tests.
const { defineConfig } = require("@playwright/test")

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 240000,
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
    trace: "retain-on-failure",
    // 使用 Playwright 自带的 Chromium（由 `npx playwright install chromium` 安装）；
    // 仅在显式设置 PLAYWRIGHT_CHROMIUM_EXECUTABLE 时改用外部浏览器（例如 CI 容器内的 Edge/Chrome）。
    // 注意：本机 Edge 159 在 headless 下约 30s 后自行退出（exit 0），会截断 142 路由长用例，
    // 因此不再默认回退到系统 Edge。
    // 使用完整 Chromium（channel: "chromium" 走新版 headless），避免额外依赖 headless-shell。
    channel: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? undefined : "chromium",
    launchOptions: (() => {
      if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
        return { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
      }
      return {}
    })()
  },
  webServer: {
    command: "node tests/static-server.js",
    url: "http://127.0.0.1:4173/login",
    reuseExistingServer: true,
    timeout: 30000
  }
})
