import type { UsesGroup, UsesPhoto } from "@/features/portfolio/types/uses";

/** When the list was last changed, "MM.YYYY". Bump it with every edit. */
export const USES_UPDATED = "11.2026";

/** Optional desk photo; rendered only once the file exists in public/. */
export const USES_PHOTO: UsesPhoto = {
  alt: "My desk setup",
  height: 900,
  src: "/images/uses/desk.webp",
  width: 1600,
};

/** Day-to-day tools, services and hardware, shown on /uses and /uses.md. */
export const USES: UsesGroup[] = [
  {
    items: [
      {
        description:
          "My daily driver. The M1 Pro with 16GB RAM and a 512GB SSD still gets through big repos, Docker and far too many browser tabs without a sweat.",
        key: "macbook",
        status: "main",
        title: "16″ MacBook Pro (2021)",
      },
      {
        description:
          "My backup machine (16GB RAM, 512GB SSD), and a good reminder of how the web feels outside the Apple bubble.",
        key: "thinkpad-e16",
        status: "backup",
        title: "Lenovo ThinkPad E16 Gen 2 (AMD)",
      },
      {
        description:
          "My phone (256GB), and the real device I test mobile layouts and Safari quirks on.",
        key: "iphone",
        title: "iPhone 16 Pro Max",
      },
    ],
    key: "computers",
    title: "Computers & phone",
  },
  {
    items: [
      {
        description:
          "32 inches of 4K with a USB-C hub, so one cable connects, charges and drives the whole desk.",
        key: "dell-u3223qe",
        title: "Dell UltraSharp 32 4K (U3223QE)",
      },
      {
        description:
          "A tenkeyless mechanical keyboard that pairs with both of my machines and switches between Mac and Windows layouts.",
        key: "keychron-k8",
        title: "Keychron K8",
      },
      {
        description:
          "The thumb wheel alone is worth it; scrolling sideways through wide tables and timelines is effortless.",
        key: "mx-master-3",
        title: "Logitech MX Master 3",
      },
      {
        href: "https://www.instagram.com/woodtaraash/",
        description:
          "Made to order by Woodtaraash, with a solid wood top. Easily the nicest thing in the room.",
        key: "desk",
        title: "Custom-made desk",
      },
      {
        description:
          "For calls, quick focus sessions and everything on the go.",
        key: "airpods-pro-2",
        title: "AirPods Pro 2",
      },
      {
        description:
          "For long, deep-focus sessions when I want to disappear into the work.",
        key: "bose-qc",
        title: "Bose QuietComfort",
      },
      {
        description: "How I switch off after a long day.",
        key: "ps5",
        title: "PlayStation 5",
      },
    ],
    key: "desk",
    title: "Desk setup",
  },
  {
    items: [
      {
        href: "https://code.visualstudio.com",
        description:
          "My editor for everything. Fast enough, endlessly extensible, and the one every team already knows.",
        key: "vscode",
        title: "VS Code",
      },
      {
        href: "https://ghostty.org",
        description:
          "Fast, native and GPU-accelerated. Everything a terminal should be, and nothing it shouldn't.",
        key: "ghostty",
        status: "main",
        title: "Ghostty",
      },
      {
        href: "https://cmux.com",
        description:
          "Built on Ghostty, with vertical tabs and notifications, so I can keep several coding agents running side by side.",
        key: "cmux",
        title: "cmux",
      },
      {
        href: "https://support.apple.com/guide/terminal/welcome/mac",
        description: "Always there when I need a quick one-off command.",
        key: "terminal-app",
        title: "Terminal.app",
      },
      {
        href: "https://ohmyz.sh",
        description:
          "Plugins, aliases and a clean prompt on top of zsh. One of the first things I set up on a new machine.",
        key: "oh-my-zsh",
        title: "Oh My Zsh",
      },
      {
        href: "https://brew.sh",
        description:
          "How almost every app and CLI on my Mac gets installed and kept up to date.",
        key: "homebrew",
        title: "Homebrew",
      },
    ],
    key: "editor",
    title: "Editor & terminal",
  },
  {
    items: [
      {
        href: "https://openai.com/codex/",
        description:
          "OpenAI's coding agent. Great for well-scoped tasks I can hand off and review later.",
        key: "codex",
        title: "Codex",
      },
      {
        href: "https://claude.ai",
        description:
          "My go-to for thinking through problems, reviewing code and running agents in the terminal.",
        key: "claude",
        title: "Claude",
      },
      {
        href: "https://antigravity.google",
        description:
          "Google's agent-first IDE. I use it to see how far an agent can take a feature on its own.",
        key: "antigravity",
        title: "Antigravity",
      },
      {
        href: "https://gemini.google.com",
        description:
          "Handy for research and for making sense of long documents.",
        key: "gemini",
        title: "Gemini",
      },
      {
        href: "https://commandcode.ai",
        description:
          "A terminal coding agent that learns my coding taste over time. Still exploring it.",
        key: "command-code",
        title: "Command Code",
      },
    ],
    key: "ai",
    title: "AI",
  },
  {
    items: [
      {
        href: "https://helium.computer",
        description:
          "My main browser. Private, fast and Chromium-based, without the bloat.",
        key: "helium",
        status: "main",
        title: "Helium",
      },
      {
        href: "https://ardia.dev",
        description: "The new browser I'm trying right now, and loving so far.",
        key: "ardia",
        status: "trying",
        title: "Ardia",
      },
      {
        href: "https://brave.com",
        description: "Chromium with privacy switched on by default.",
        key: "brave",
        title: "Brave",
      },
      {
        href: "https://www.google.com/chrome/",
        description:
          "For DevTools, Lighthouse and checking what most users actually see.",
        key: "chrome",
        title: "Chrome",
      },
      {
        href: "https://www.firefox.com",
        description: "To make sure everything I build works on Gecko too.",
        key: "firefox",
        title: "Firefox",
      },
      {
        href: "https://zen-browser.app",
        description:
          "A calm, Firefox-based browser with vertical tabs, for when I want fewer distractions.",
        key: "zen",
        title: "Zen",
      },
    ],
    key: "browsers",
    title: "Browsers",
  },
  {
    items: [
      {
        href: "https://react.dev/learn/react-developer-tools",
        description:
          "For inspecting component trees and hunting down unnecessary re-renders.",
        key: "react-devtools",
        title: "React Developer Tools",
      },
      {
        href: "https://angular.dev/tools/devtools",
        description:
          "For digging into components, signals and change detection.",
        key: "angular-devtools",
        title: "Angular DevTools",
      },
      {
        href: "https://devtools.vuejs.org",
        description: "For inspecting components, state and events in Vue apps.",
        key: "vue-devtools",
        title: "Vue.js devtools",
      },
    ],
    key: "extensions",
    title: "Browser extensions",
  },
  {
    items: [
      {
        href: "https://www.usebruno.com",
        description:
          "My favourite API client. Collections live as plain files in the repo, so they get reviewed like code.",
        key: "bruno",
        title: "Bruno",
      },
      {
        href: "https://www.postman.com",
        description:
          "Still the common ground when a team already shares its collections there.",
        key: "postman",
        title: "Postman",
      },
      {
        href: "https://tableplus.com",
        description:
          "A fast, native database GUI for when I need to look at the data, not just query it.",
        key: "tableplus",
        title: "TablePlus",
      },
      {
        href: "https://www.docker.com",
        description:
          "Databases and services for local development, without cluttering my machine.",
        key: "docker",
        title: "Docker",
      },
      {
        href: "https://www.figma.com",
        description:
          "Where designs come from, and where I check spacing, tokens and handoff details.",
        key: "figma",
        title: "Figma",
      },
    ],
    key: "dev-tools",
    title: "Dev tools",
  },
  {
    items: [
      {
        href: "https://www.raycast.com",
        description:
          "Replaced Spotlight on day one. Launcher, clipboard history, snippets and quick maths, all from the keyboard.",
        key: "raycast",
        title: "Raycast",
      },
      {
        href: "https://github.com/vorssaint/vorssaint-utils",
        description:
          "A free, open-source menu bar toolkit that replaces a handful of small paid utilities, from per-app volume to keep-awake.",
        key: "vorssaint",
        title: "Vorssaint",
      },
      {
        href: "https://github.com/waydabber/BetterDisplay",
        description:
          "Makes the 4K monitor look its best with proper HiDPI scaling.",
        key: "betterdisplay",
        title: "BetterDisplay",
      },
      {
        href: "https://support.apple.com/guide/passwords/welcome/mac",
        description:
          "Passwords and passkeys, synced across all my Apple devices.",
        key: "apple-passwords",
        title: "Apple Passwords",
      },
      {
        href: "https://obsidian.md",
        description:
          "My second brain. Plain markdown files for notes, ideas and drafts.",
        key: "obsidian",
        title: "Obsidian",
      },
      {
        href: "https://support.apple.com/guide/notes/welcome/mac",
        description: "For quick notes and lists I need on my phone right away.",
        key: "apple-notes",
        title: "Apple Notes",
      },
    ],
    key: "apps",
    title: "Apps",
  },
  {
    items: [
      {
        href: "https://slack.com",
        description: "Where most team conversations happen.",
        key: "slack",
        title: "Slack",
      },
      {
        href: "https://discord.com",
        description: "For developer communities and open-source projects.",
        key: "discord",
        title: "Discord",
      },
      {
        href: "https://zoom.us",
        description: "For client calls and interviews.",
        key: "zoom",
        title: "Zoom",
      },
    ],
    key: "communication",
    title: "Communication",
  },
  {
    items: [
      {
        href: "https://www.cloudflare.com",
        description: "DNS and edge for my domains.",
        key: "cloudflare",
        title: "Cloudflare",
      },
      {
        href: "https://vercel.com",
        description:
          "Where this site and most of my side projects are deployed.",
        key: "vercel",
        title: "Vercel",
      },
      {
        href: "https://github.com",
        description: "Where all my code lives, along with CI and code review.",
        key: "github",
        title: "GitHub",
      },
      {
        href: "https://www.spaceship.com",
        description: "A domain registrar with a clean, no-nonsense checkout.",
        key: "spaceship",
        title: "Spaceship",
      },
      {
        href: "https://www.namecheap.com",
        description: "My long-time domain registrar.",
        key: "namecheap",
        title: "Namecheap",
      },
    ],
    key: "services",
    title: "Services",
  },
];
