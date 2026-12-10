import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://sukykuye.com",
  trailingSlash: "never",
  build: { format: "file" },
});
