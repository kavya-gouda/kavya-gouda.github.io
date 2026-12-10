import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://kavya-gouda.blog",
  integrations: [sitemap()],
  trailingSlash: "ignore",
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed", wrap: false },
  },
});