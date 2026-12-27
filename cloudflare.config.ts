import { bindings, defineConfig } from "cf/config";

export default defineConfig({
    worker: {
        assets: {
            notFoundHandling: "404-page",
        },
        compatibilityDate: "2025-09-02",
        compatibilityFlags: ["nodejs_compat"],
        env: {
            BUN_VERSION: bindings.text("1.3.4"),
        },
        name: "me2",
    },
});
