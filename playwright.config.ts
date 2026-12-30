import net from "node:net";

import { defineConfig, devices } from "@playwright/test";

/** A port that no program uses, so that a test never meets another server. */
async function freePort(): Promise<number> {
  const server = net.createServer();
  await new Promise<void>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve()),
  );
  const address = server.address();
  await new Promise((resolve) => server.close(resolve));
  if (address === null || typeof address === "string")
    throw new Error("the system gave no port");
  return address.port;
}

// The worker processes read this file again. They inherit the first ports.
const pagePort = (process.env["XILA_TEST_PORT"] ??= String(await freePort()));
const astroPort = (process.env["XILA_TEST_ASTRO_PORT"] ??= String(
  await freePort(),
));
const chromium = process.env["XILA_CHROMIUM_PATH"];

export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  forbidOnly: process.env["CI"] !== undefined,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    ...(chromium && { launchOptions: { executablePath: chromium } }),
  },
  projects: [
    {
      name: "page",
      testIgnore: "astro.test.ts",
      use: { baseURL: `http://127.0.0.1:${pagePort}/` },
    },
    {
      name: "astro",
      testMatch: "astro.test.ts",
      use: { baseURL: `http://127.0.0.1:${astroPort}/` },
    },
  ],
  webServer: [
    {
      command: `npx vite preview page --host 127.0.0.1 --strictPort --port ${pagePort}`,
      port: Number(pagePort),
      reuseExistingServer: false,
    },
    {
      command: `npx astro preview --root tests/projects/astro --host 127.0.0.1 --port ${astroPort} --ignore-lock`,
      port: Number(astroPort),
      reuseExistingServer: false,
    },
  ],
});
