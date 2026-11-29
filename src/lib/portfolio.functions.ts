import { createServerFn } from "@tanstack/react-start";

import {
  breadcrumbListJsonLd,
  profilePageJsonLd,
  websiteJsonLd,
} from "@/config/json-ld";
import { TECH_STACK_GROUPS } from "@/features/portfolio/data/tech-stack";
import { USES, USES_PHOTO, USES_UPDATED } from "@/features/portfolio/data/uses";
import { hasPublicFile } from "@/lib/public-asset";
import { jsonLdScript } from "@/lib/seo";

/** Serialised (and <-escaped) JSON-LD, ready for a head() script tag. */
export const getSiteJsonLd = createServerFn({ method: "GET" }).handler(
  () => jsonLdScript(websiteJsonLd).children
);

/** Home: the featured stack as plain data (icon paths, not simple-icons objects) + ProfilePage JSON-LD. */
export const getHomeData = createServerFn({ method: "GET" }).handler(() => ({
  jsonLd: jsonLdScript(profilePageJsonLd()).children,
  stack: TECH_STACK_GROUPS.map((group) => ({
    items: group.items.map((item) => ({
      fallback: item.fallbackIcon?.displayName,
      href: item.href,
      key: item.key,
      path: item.icon?.path,
      title: item.title,
    })),
    title: group.title,
  })),
}));

export type StackGroup = Awaited<
  ReturnType<typeof getHomeData>
>["stack"][number];

/** /uses: groups, last-updated date, optional desk photo and breadcrumb JSON-LD. */
export const getUsesData = createServerFn({ method: "GET" }).handler(() => ({
  groups: USES.map((group) => ({
    items: group.items.map((item) => ({
      href: item.href,
      key: item.key,
      description: item.description,
      status: item.status,
      title: item.title,
    })),
    key: group.key,
    title: group.title,
  })),
  photo: hasPublicFile(USES_PHOTO.src) ? USES_PHOTO : undefined,
  updated: USES_UPDATED,
  jsonLd: jsonLdScript(
    breadcrumbListJsonLd([
      { href: "/", name: "Home" },
      { href: "/uses", name: "Uses" },
    ])
  ).children,
}));

export type UsesGroupData = Awaited<
  ReturnType<typeof getUsesData>
>["groups"][number];
