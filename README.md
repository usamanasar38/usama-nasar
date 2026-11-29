<p>
  <a href="https://usamanasar.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./public/brand/lockup-dark.svg" />
      <img alt="Usama Nasar" src="./public/brand/lockup-light.svg" width="252" height="44" />
    </picture>
  </a>
</p>

<p>
  <img alt="TanStack Start" src="https://img.shields.io/badge/TanStack_Start-1.x-0a0a0a?style=flat-square" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-0a0a0a?style=flat-square&logo=react" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-0a0a0a?style=flat-square&logo=tailwindcss" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-0a0a0a?style=flat-square&logo=typescript" />
</p>

A fast, accessible dev portfolio and blog showcasing my work as a senior frontend & full-stack engineer.

→ Live site: [usamanasar.dev](https://usamanasar.dev)

[![usamanasar.dev, dark](./public/og-default-dark.png#gh-dark-mode-only)](https://usamanasar.dev#gh-dark-mode-only) [![usamanasar.dev, light](./public/og-default-light.png#gh-light-mode-only)](https://usamanasar.dev#gh-light-mode-only)

## Overview

### Stack

- [TanStack Start](https://tanstack.com/start) (React 19, SSR, Vite, Nitro)
- Tailwind CSS v4
- shadcn/ui (`base-mira` on Base UI)
- Motion, Phosphor icons, simple-icons
- Deployed on Vercel

### Featured

- Clean, monochrome design with one blue accent
- Light/Dark/System themes with no flash on load
- Every page server-rendered and prerendered to static HTML
- Command palette (<kbd>⌘K</kbd>) for pages, posts, projects and actions
- Dock with search, copy email, book a call and a sound toggle
- Soft UI sounds, loaded only after the first interaction and always mutable
- vCard integration
- SEO optimized ([JSON-LD schema](https://json-ld.org), sitemap, robots, Open Graph)
- AI-ready with [/llms.txt](https://llmstxt.org) and a `.md` twin for every section
- Spam-protected email and phone
- Strict code quality with [Ultracite](https://www.ultracite.ai) (Oxlint + Oxfmt)

### Content

Typed portfolio data and a markdown blog powered by [content-collections](https://www.content-collections.dev):

- Single source of truth for profile, experience, projects, stack, education and recognition
- `.md` / `.mdx` posts with frontmatter validation
- Build-time syntax highlighting with rehype-pretty-code + Shiki (light and dark)
- Table of contents, zoomable images, tag filter and previous/next links
- Raw `.md` endpoints for AI readability
- Themed Open Graph images generated with satori
- RSS feed for content distribution

## Development

Please refer to the [Development Guide](./DEVELOPMENT.md) for setup, scripts, project structure and how to write a post.

Design rules live in [docs/design](./docs/design/) and [AGENTS.md](./AGENTS.md).
