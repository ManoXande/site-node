import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://manoxande.github.io",
  base: "/site-node",
  output: "static",
  trailingSlash: "always",
});
