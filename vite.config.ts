import { cloudflare } from "@cloudflare/vite-plugin";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { redact as viteRedact } from "@tanstack/redact/vite";
import viteReact from "@vitejs/plugin-react";
import ultracite from "ultracite/oxfmt";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";
import remix from "ultracite/oxlint/remix";
import vitest from "ultracite/oxlint/vitest";
import type { Plugin } from "vite-plus";
import { defineConfig, lazyPlugins } from "vite-plus";

const ignorePatterns = [
    ".agents/**",
    "AGENTS.md",
    "**/routeTree.gen.ts",
] as string[];

const config = defineConfig({
    staged: {
        "*": "vp check --fix",
    },
    fmt: {
        ...ultracite,
        ignorePatterns,
        tabWidth: 4,
    },
    lint: {
        extends: [core, react, remix, vitest],
        env: core.env,
        ignorePatterns,
        jsPlugins: [
            {
                name: "vite-plus",
                specifier: "vite-plus/oxlint-plugin",
            },
        ],
        rules: {
            "vite-plus/prefer-vite-plus-imports": "error",
        },
        options: {
            typeAware: true,
            typeCheck: true,
        },
    },
    plugins: lazyPlugins(() => {
        if (process.env.VITEST === "true") {
            return [];
        }
        return [
            devtools(),
            cloudflare({ viteEnvironment: { name: "ssr" } }),
            tailwindcss(),
            tanstackStart(),
            viteReact(),
            // @tanstack/redact/vite is typed as returning `any`; narrow it for lazyPlugins.
            // oxlint-disable-next-line typescript/no-unsafe-type-assertion, typescript/no-unnecessary-type-assertion
            viteRedact() as unknown as Plugin[],
        ];
    }),
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        projects: [
            {
                extends: false,
                plugins: [
                    cloudflareTest({
                        config: true,
                        main: "./src/__tests__/worker.ts",
                        miniflare: { compatibilityDate: "2026-12-09" },
                    }),
                ],
                resolve: {
                    tsconfigPaths: true,
                },
            },
        ],
    },
});

export default config;
