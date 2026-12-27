import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { SITE_URL } from "./src/lib/seo";

export default defineConfig({
    output: "static",
    server: { port: 3000 },
    site: SITE_URL,
    vite: {
        plugins: [tailwindcss()],
    },
});
