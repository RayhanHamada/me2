import { cloudflare } from "@cloudflare/vite-plugin";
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

const ignorePatterns = [".agents/**", "**/routeTree.gen.ts"] as string[];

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
    plugins: lazyPlugins(() => [
        devtools(),
        cloudflare({ viteEnvironment: { name: "ssr" } }),
        tailwindcss(),
        tanstackStart(),
        viteReact(),
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        viteRedact() as unknown as Plugin[],
    ]),
    resolve: {
        tsconfigPaths: true,
    },
});

export default config;
