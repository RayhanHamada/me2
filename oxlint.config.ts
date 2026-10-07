import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";
import remix from "ultracite/oxlint/remix";
import vitest from "ultracite/oxlint/vitest";

import ignorePatterns from "./oxignore.json" with { type: "json" };

export default defineConfig({
    extends: [core, react, remix, vitest],
    ignorePatterns,
});
