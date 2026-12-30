import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [react()],
  build: { inlineStylesheets: "never" },
  telemetry: false,
} as Parameters<typeof defineConfig>[0]);
