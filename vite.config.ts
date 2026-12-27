import ultracite from "ultracite/oxfmt";
import astro from "ultracite/oxlint/astro";
import core from "ultracite/oxlint/core";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

const ignorePatterns = ["AGENTS.md", ".astro/**"] as string[];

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
        extends: [core, astro, vitest],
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
    resolve: {
        tsconfigPaths: true,
    },
    test: {},
});

export default config;
