import { env } from "@/env";
import { SOCIAL } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";
import { resolveThemedSrc } from "@/features/portfolio/lib/themed-image";

const APP_URL = env.VITE_APP_URL ?? USER.website;
const TRAILING_SLASH = /\/$/u;
const ABSOLUTE_URL = /^https?:\/\//u;

export const SITE_INFO = {
  name: USER.displayName,
  url: APP_URL.replace(TRAILING_SLASH, ""),
  title: `${USER.displayName} – ${USER.jobTitle}`,
  titleTemplate: (page: string) => `${page} – ${USER.displayName}`,
  description: USER.bio,
  keywords: USER.keywords,
  /** Light OG image is the default og:image; dark is available for future per-theme use */
  ogImage: resolveThemedSrc(USER.ogImage),
  locale: "en_US",
};

/** Matches --background in app.css for each theme. */
export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#0a0a0a",
} as const;

export interface NavItem {
  title: string;
  href: string;
}

export const MAIN_NAV: NavItem[] = [
  { title: "projects", href: "/#projects" },
  { title: "writing", href: "/writing" },
];

export const MOBILE_NAV: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Projects", href: "/#projects" },
  { title: "Writing", href: "/writing" },
];

export const X_HANDLE = SOCIAL.x.handle;
export const GITHUB_USERNAME = SOCIAL.github.handle;

/** Footer "source code" link. */
export const SOURCE_CODE_GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

/** Booking link for the dock and contact section; hidden while it holds a `[BRACKETS]` placeholder. */
export const CAL_URL = "https://cal.com/[handle]";

export const UTM_PARAMS = { utm_source: "usamanasar.dev" };

/** Absolute URL for a site path ("/writing" → "https://usamanasar.dev/writing"). */
export const absoluteUrl = (path = "/") => {
  if (ABSOLUTE_URL.test(path)) {
    return path;
  }

  return `${SITE_INFO.url}${path.startsWith("/") ? path : `/${path}`}`;
};
