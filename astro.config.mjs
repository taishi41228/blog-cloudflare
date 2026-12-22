import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { defineConfig, fontProviders } from "astro/config";
import emdash, { local } from "emdash/astro";
import { Features } from "lightningcss";
// import { sqlite } from "emdash/db";
// import { d1, r2, sandbox } from "@emdash-cms/cloudflare";
import { d1 } from "@emdash-cms/cloudflare";
// const database = import.meta.env.PROD
//   ? d1({ binding: "DB", session: "auto", coalesce: true })
//   : sqlite({ url: "file:./data.db" });
// const storage = import.meta.env.PROD
//   ? r2({ binding: "MEDIA" })
//   : local({
//       directory: "./uploads",
//       baseUrl: "/_emdash/api/media/file",
//     });

export default defineConfig({
  output: "server",
  adapter: cloudflare(),
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  vite: {
    css: {
      // Keep light-dark() native so the footer theme switcher works in
      // production. For older browsers, Lightning CSS otherwise rewrites
      // it into variables that follow only prefers-color-scheme, which the
      // :root.light / :root.dark color-scheme rules in Base.astro can't
      // reach. Browsers without light-dark() get the light fallback in
      // tokens.css.
      lightningcss: { exclude: Features.LightDark },
    },
  },
  integrations: [
    react(),
    emdash({
      database: d1({ binding: "DB", session: "auto", coalesce: true }),
      storage: local({
        directory: "./uploads",
        baseUrl: "/_emdash/api/media/file",
      }),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-body",
      weights: [400, 500, 600, 700],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      weights: [400, 500],
      fallbacks: ["monospace"],
    },
  ],
  devToolbar: { enabled: false },
});
