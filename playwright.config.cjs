const { defineConfig } = require('@playwright/test');

// Tests run against the production web build. Uses the installed Chrome.
module.exports = defineConfig({
  testDir: './tests/browser',
  timeout: 120000,
  workers: 1,
  outputDir: './test-results/artifacts',
  use: { baseURL: 'http://localhost:8101', channel: 'chrome', viewport: { width: 390, height: 844 }, trace: 'retain-on-failure' },
  webServer: {
    command: 'npx expo export -p web && npx expo serve --port 8101',
    url: 'http://localhost:8101',
    timeout: 300000,
    reuseExistingServer: false,
  },
});
