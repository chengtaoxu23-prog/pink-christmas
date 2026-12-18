/**
 * Playwright E2E configuration for the pink Christmas gift.
 *
 * Design goals:
 *  - Zero browser downloads: uses the system Chrome (`channel: 'chrome'`).
 *  - Self-contained: starts the static preview server on 127.0.0.1:4173 from
 *    `docs/` unless a server is already running there (reuseExistingServer).
 *  - No repo pollution: reports / traces / screenshots go under /tmp/pinkshots.
 *  - Deterministic WebGL in headless Chrome: ANGLE/Metal + ignore GPU blocklist.
 *
 * Overrides:
 *  - E2E_PORT=4181        use another local port (the config starts its own server)
 *  - E2E_BASE_URL=...     point at an already served build (skips webServer)
 *  - E2E_WORKERS=1        force a worker count (default 2)
 *
 * Run from `pink-christmas/`:
 *    npm run build && npm run test:e2e
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const root = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.E2E_PORT || process.env.PORT || 4173);
const externalBaseURL = process.env.E2E_BASE_URL;
const baseURL = externalBaseURL || `http://127.0.0.1:${PORT}`;
const workers = Number(process.env.E2E_WORKERS || 2);

export const CHROME_ARGS = [
  '--use-angle=metal',
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--autoplay-policy=no-user-gesture-required',
];

export const FAKE_CAMERA_ARGS = [
  '--use-fake-device-for-media-stream',
  '--use-fake-ui-for-media-stream',
];

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.mjs',
  outputDir: '/tmp/pinkshots/playwright-artifacts',
  fullyParallel: false,
  workers,
  retries: 0,
  forbidOnly: true,
  timeout: 60_000,
  expect: {
    timeout: 8_000,
  },
  reporter: [['list']],
  use: {
    baseURL,
    headless: true,
    channel: 'chrome',
    viewport: { width: 1280, height: 800 },
    actionTimeout: 10_000,
    navigationTimeout: 25_000,
    launchOptions: { args: CHROME_ARGS },
    screenshot: 'only-on-failure',
    trace: 'off',
    video: 'off',
  },
  webServer: externalBaseURL
    ? undefined
    : {
        command: 'node scripts/serve.mjs',
        url: baseURL,
        cwd: root,
        reuseExistingServer: true,
        timeout: 20_000,
        env: { ...process.env, PORT: String(PORT) },
      },
});
