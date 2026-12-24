import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
    plugins: [
        cloudflareTest({
            config: true,
            main: "./src/__tests__/worker.ts",
            miniflare: { compatibilityDate: "2026-12-09" },
        }),
    ],
});
