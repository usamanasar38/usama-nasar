import { readdirSync, statSync } from "node:fs";
import nodePath from "node:path";

import contentCollections from "@content-collections/vite";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { FontaineTransform } from "fontaine";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import type { Plugin } from "vite";

const root = import.meta.dirname;
const publicDir = nodePath.join(root, "public");

const listPublicFiles = () =>
  readdirSync(publicDir, { recursive: true, encoding: "utf-8" }).flatMap(
    (name) =>
      statSync(nodePath.join(publicDir, name)).isFile()
        ? [`/${name.split(nodePath.sep).join("/")}`]
        : []
  );

const publicFiles = () => {
  const id = "virtual:public-files";
  const resolved = `\0${id}`;

  return {
    load: (loadId: string) =>
      loadId === resolved
        ? `export default new Set(${JSON.stringify(listPublicFiles())});`
        : null,
    name: "un:public-files",
    resolveId: (source: string) => (source === id ? resolved : null),
  } satisfies Plugin;
};

const PHOSPHOR_DEFS = /@phosphor-icons\/react\/dist\/defs\/[^/]+\.es\.js$/u;

const PHOSPHOR_WEIGHT =
  /\n {2}\[\n {4}"(?<weight>bold|duotone|fill|light|regular|thin)",/gu;

// WARNING: every Phosphor icon is stripped to its regular weight; an icon drawn in another weight must be listed here.
const PHOSPHOR_WEIGHT_OVERRIDES = new Map([["Heart", "fill"]]);

const phosphorRegularOnly = () =>
  ({
    enforce: "pre",
    name: "un:phosphor-regular-only",
    transform(code, id) {
      if (!PHOSPHOR_DEFS.test(id.split("?")[0] ?? "")) {
        return null;
      }

      const name = /(?<name>[^/]+)\.es\.js/u.exec(id)?.groups?.name ?? "";
      const keep = PHOSPHOR_WEIGHT_OVERRIDES.get(name) ?? "regular";
      const entries = [...code.matchAll(PHOSPHOR_WEIGHT)];
      const [first] = entries;

      const regularIndex = entries.findIndex(
        (entry) => entry.groups?.weight === keep
      );

      const regular = entries[regularIndex];
      const end = code.lastIndexOf("\n]);");

      if (first === undefined || regular === undefined || end === -1) {
        return null;
      }

      const next = entries[regularIndex + 1];

      const body = code
        .slice(regular.index, next === undefined ? end : next.index)
        .replace(/,\s*$/u, "");

      return {
        code: code.slice(0, first.index) + body + code.slice(end),
        map: null,
      };
    },
  }) satisfies Plugin;

const config = defineConfig({
  plugins: [
    devtools(),
    phosphorRegularOnly(),
    publicFiles(),
    contentCollections(),
    nitro(),
    FontaineTransform.vite({
      fallbacks: {
        "Commit Mono": ["Menlo", "Consolas", "Courier New"],
        "Host Grotesk Variable": ["Arial", "Helvetica Neue", "Segoe UI"],
      },
      resolvePath: (id) =>
        id.startsWith("/node_modules/")
          ? new URL(`.${id}`, `file://${root}/`)
          : new URL(`public${id}`, `file://${root}/`),
    }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        crawlLinks: true,
        enabled: true,
        failOnError: true,
        filter: ({ path }) => path !== "/vcard" && !path.includes("#"),
      },
      pages: [
        "/robots.txt",
        "/llms-full.txt",
        "/about.md",
        "/experience.md",
        "/projects.md",
        "/education.md",
        "/recognition.md",
        "/uses.md",
      ].map((path) => ({ path })),
    }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  build: { sourcemap: process.env.ANALYZE === "1" },
  resolve: { tsconfigPaths: true },
});

export default config;
