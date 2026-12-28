import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:4319';
/** Uses the installed Chrome, so there is no browser to download. */
const channel = 'chrome';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 4,
  use: { baseURL, channel },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1360, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4319 --strictPort',
    url: baseURL,
  },
});
