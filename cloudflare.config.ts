import { defineConfig } from "cf/config";

export default defineConfig({
    worker: {
        assets: {
            notFoundHandling: "404-page",
        },
        compatibilityDate: "2025-09-02",
        name: "me2",
    },
});
