import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://rodrigoreus.github.io",
  base: "/site-apvs/",
  integrations: [react()],
});
