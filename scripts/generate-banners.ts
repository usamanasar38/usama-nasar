import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { Resvg } from "@resvg/resvg-js";
import { createElement } from "react";
import type { CSSProperties, ReactNode } from "react";
import satori from "satori";
import {
  siAngular,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siTypescript,
  siVuedotjs,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";

import { USER } from "../src/features/portfolio/data/user.ts";

const ROOT = new URL("../", import.meta.url);
const TILE_SIZE = 44;
const ICON_SIZE = 20;
const GRID = 24;
const SCHEME = /^https?:\/\//u;
const WAVE_PATH = "M10 16V37A11 11 0 0 0 32 37V27A11 11 0 0 1 54 27V48";
const OUT_DIR = process.argv[2] ?? "dist/banners";

interface Layout {
  name: "linkedin" | "x";
  width: number;
  height: number;
  contentLeft: number;
  contentWidth: number;
  waveScale: number;
  waveX: number;
  waveY: number;
}

const LAYOUTS: Layout[] = [
  {
    contentLeft: 600,
    contentWidth: 900,
    height: 396,
    name: "linkedin",
    waveScale: 6.2,
    waveX: 70,
    waveY: -12,
    width: 1584,
  },
  {
    contentLeft: 560,
    contentWidth: 880,
    height: 500,
    name: "x",
    waveScale: 7.2,
    waveX: 60,
    waveY: -20,
    width: 1500,
  },
];

const SKILLS: SimpleIcon[] = [
  siReact,
  siNextdotjs,
  siAngular,
  siVuedotjs,
  siTypescript,
  siNodedotjs,
];

const label = (icon: SimpleIcon) =>
  icon.title === "Vue.js" ? "Vue" : icon.title;

const fromRoot = (path: string) => fileURLToPath(new URL(path, ROOT));

interface Theme {
  name: "light" | "dark";
  background: string;
  foreground: string;
  muted: string;
  border: string;
  chip: string;
  grid: string;
  brand: string;
  tile: string;
}

const THEMES: Theme[] = [
  {
    background: "#ffffff",
    border: "#e5e5e5",
    brand: "#2563eb",
    chip: "#f5f5f5",
    foreground: "#0a0a0a",
    grid: "#e5e5e5",
    muted: "#737373",
    name: "light",
    tile: "public/brand/tile-light.svg",
  },
  {
    background: "#0a0a0a",
    border: "#262626",
    brand: "#60a5fa",
    chip: "#171717",
    foreground: "#fafafa",
    grid: "#1f1f1f",
    muted: "#a3a3a3",
    name: "dark",
    tile: "public/brand/tile-dark.svg",
  },
];

const WOFF_NUM_TABLES_OFFSET = 12;
const WOFF_HEADER_SIZE = 44;
const WOFF_ENTRY_SIZE = 20;

const hideLtagTable = (font: Buffer) => {
  const tables = font.readUInt16BE(WOFF_NUM_TABLES_OFFSET);

  for (let index = 0; index < tables; index += 1) {
    const offset = WOFF_HEADER_SIZE + index * WOFF_ENTRY_SIZE;

    if (font.toString("latin1", offset, offset + 4) === "ltag") {
      font.write("zltg", offset, "latin1");
    }
  }

  return font;
};

const readFont = async (file: string) =>
  hideLtagTable(await readFile(fromRoot(`node_modules/${file}`)));

const svgUri = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const backdrop = (theme: Theme, layout: Layout) =>
  svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${layout.width}" height="${layout.height}" viewBox="0 0 ${layout.width} ${layout.height}">
  <defs>
    <pattern id="dots" width="${GRID}" height="${GRID}" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.5" fill="${theme.grid}"/>
    </pattern>
    <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="${theme.background}" stop-opacity="0"/>
      <stop offset="0.55" stop-color="${theme.background}" stop-opacity="0.6"/>
      <stop offset="1" stop-color="${theme.background}" stop-opacity="1"/>
    </linearGradient>
  </defs>
  <rect width="${layout.width}" height="${layout.height}" fill="${theme.background}"/>
  <rect width="${layout.width}" height="${layout.height}" fill="url(#dots)"/>
  <rect width="${layout.width}" height="${layout.height}" fill="url(#fade)"/>
  <g transform="translate(${layout.waveX} ${layout.waveY}) scale(${layout.waveScale})">
    <path d="${WAVE_PATH}" fill="none" stroke="${theme.border}" stroke-width="6" stroke-linecap="butt"/>
    <path d="${WAVE_PATH}" fill="none" stroke="${theme.brand}" stroke-width="0.35" stroke-dasharray="2 1.4" opacity="0.9"/>
  </g>
</svg>`);

const iconUri = (icon: SimpleIcon, color: string) =>
  svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="${color}" d="${icon.path}"/></svg>`
  );

const div = (style: CSSProperties, children?: ReactNode, key?: string) =>
  createElement("div", { key, style }, children);

const chip = (theme: Theme, icon: SimpleIcon) =>
  div(
    {
      alignItems: "center",
      backgroundColor: theme.chip,
      border: `1px solid ${theme.border}`,
      borderRadius: 999,
      color: theme.foreground,
      display: "flex",
      fontFamily: "Host Grotesk",
      fontSize: 19,
      fontWeight: 500,
      gap: 9,
      height: 40,
      paddingLeft: 14,
      paddingRight: 18,
    },
    [
      createElement("img", {
        height: ICON_SIZE,
        key: "icon",
        src: iconUri(icon, theme.foreground),
        width: ICON_SIZE,
      }),
      createElement("span", { key: "label" }, label(icon)),
    ],
    icon.slug
  );

const banner = (theme: Theme, layout: Layout, tileSrc: string) =>
  div(
    {
      backgroundImage: `url(${backdrop(theme, layout)})`,
      backgroundSize: `${layout.width}px ${layout.height}px`,
      boxSizing: "border-box",
      display: "flex",
      height: layout.height,
      width: layout.width,
    },
    div(
      {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        marginLeft: layout.contentLeft,
        width: layout.contentWidth,
      },
      [
        div(
          { alignItems: "center", display: "flex", gap: 14 },
          [
            createElement("img", {
              height: TILE_SIZE,
              key: "tile",
              src: tileSrc,
              width: TILE_SIZE,
            }),
            div(
              {
                color: theme.muted,
                fontFamily: "Commit Mono",
                fontSize: 20,
              },
              USER.displayName.toLowerCase(),
              "name"
            ),
          ],
          "brand"
        ),
        div(
          {
            color: theme.foreground,
            fontFamily: "Host Grotesk",
            fontSize: 54,
            fontWeight: 600,
            letterSpacing: "-0.025em",
            lineHeight: 1.05,
            marginTop: 22,
          },
          USER.jobTitle,
          "title"
        ),
        div(
          {
            color: theme.muted,
            fontFamily: "Host Grotesk",
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.3,
            marginTop: 10,
          },
          "7+ years building fast, accessible web apps that scale.",
          "lead"
        ),
        div(
          {
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            marginTop: 26,
          },
          SKILLS.map((icon) => chip(theme, icon)),
          "skills"
        ),
        div(
          {
            color: theme.brand,
            fontFamily: "Commit Mono",
            fontSize: 20,
            marginTop: 22,
          },
          USER.website.replace(SCHEME, ""),
          "site"
        ),
      ]
    )
  );

const [grotesk500, grotesk600, mono400] = await Promise.all([
  readFont("@fontsource/host-grotesk/files/host-grotesk-latin-500-normal.woff"),
  readFont("@fontsource/host-grotesk/files/host-grotesk-latin-600-normal.woff"),
  readFont("@fontsource/commit-mono/files/commit-mono-latin-400-normal.woff"),
]);

const FONTS = [
  { data: grotesk500, name: "Host Grotesk", style: "normal", weight: 500 },
  { data: grotesk600, name: "Host Grotesk", style: "normal", weight: 600 },
  { data: mono400, name: "Commit Mono", style: "normal", weight: 400 },
] as const;

const render = async (theme: Theme, layout: Layout) => {
  const tile = await readFile(fromRoot(theme.tile));

  const svg = await satori(banner(theme, layout, svgUri(tile.toString())), {
    fonts: [...FONTS],
    height: layout.height,
    width: layout.width,
  });

  const png = new Resvg(svg, { fitTo: { mode: "width", value: layout.width } })
    .render()
    .asPng();

  const out = `${OUT_DIR}/${layout.name}-banner-${theme.name}.png`;

  await writeFile(out, png);

  return `${out} (${png.length} bytes)`;
};

await mkdir(OUT_DIR, { recursive: true });

const written = await Promise.all(
  LAYOUTS.flatMap((layout) =>
    THEMES.map(async (theme) => await render(theme, layout))
  )
);

process.stdout.write(`${written.join("\n")}\n`);
