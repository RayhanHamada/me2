import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
    ...ultracite,
    ignorePatterns: [".agents/**", "**/routeTree.gen.ts"],
    tabWidth: 4,
});
