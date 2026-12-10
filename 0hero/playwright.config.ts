import { defineConfig } from '@playwright/test'

/**
 * Playwright e2e testy. Používají předinstalovaný Chromium (JSPI vyžaduje
 * Chrome 137+). V jiném prostředí nastav CHROMIUM_BIN na cestu k prohlížeči.
 */
const CHROMIUM =
  process.env.CHROMIUM_BIN || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'

export default defineConfig({
  testDir: './tests',
  timeout: 120_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 1280, height: 900 },
    launchOptions: {
      executablePath: CHROMIUM,
      args: ['--no-sandbox'],
    },
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    timeout: 60_000,
    reuseExistingServer: true,
  },
})
