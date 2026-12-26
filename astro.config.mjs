import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://sleepingeight.github.io",
  base: "/perf-hunt",
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
});
