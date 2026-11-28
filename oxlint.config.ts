import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import { jsPluginSettings, selectJsPlugins } from "ultracite/oxlint/js-plugins";
import landmines from "ultracite/oxlint/landmines";
import react from "ultracite/oxlint/react";
import shadcn from "ultracite/oxlint/shadcn";
import tanstack from "ultracite/oxlint/tanstack";
import tanstackJsPlugins from "ultracite/oxlint/tanstack/js-plugins";
import vitest from "ultracite/oxlint/vitest";

const jsPlugins = selectJsPlugins(["react-doctor"]);

export default defineConfig({
  env: core.env,
  extends: [
    core,
    react,
    tanstack,
    vitest,
    jsPlugins,
    tanstackJsPlugins,
    shadcn,
    landmines,
    antiSlop,
  ],
  ignorePatterns: [
    ...core.ignorePatterns,
    ".agents/**",
    ".claude/**",
    ".codex/**",
    ".cursor/**",
    ".gemini/**",
    ".opencode/**",
    ".commandcode/**",
    "src/components/ui/**",
    "src/components/kibo-ui/**",
    "src/hooks/use-sound.ts",
    "src/lib/sound-engine.ts",
    "src/lib/sound-types.ts",
    "src/lib/sounds/**",
    "src/routeTree.gen.ts",
  ],
  jsPlugins: [
    ...jsPlugins.jsPlugins,
    ...shadcn.jsPlugins,
    ...landmines.jsPlugins,
  ],
  options: { typeAware: true },
  settings: jsPluginSettings,
});
