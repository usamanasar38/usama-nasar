import { CAL_URL, SITE_INFO } from "@/config/site";
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";
import { decodeB64 } from "@/features/portfolio/lib/format";

/** True when a value still holds a `[BRACKETS]` placeholder for Usama to fill in. */
export const isPlaceholder = (value: string | undefined) =>
  value === undefined || /\[[^\]]+\]/u.test(value);

/** Drops drafts in production builds so placeholders never ship. */
export const visible = <T extends { draft?: boolean }>(items: T[]) =>
  import.meta.env.PROD ? items.filter((item) => item.draft !== true) : items;

export const site = {
  /** Booking link; undefined while CAL_URL is still a placeholder (hides "Book a call"). */
  calendar: isPlaceholder(CAL_URL) ? undefined : CAL_URL,
  name: USER.displayName,
  resume: USER.resume.default,
  url: SITE_INFO.url,
} as const;

/**
 * Decodes the email for clipboard and mailto actions on interaction. Never render it
 * during SSR; use `ProtectedLink` / `ProtectedText` so the address stays out of the HTML.
 */
export const readEmail = () => decodeB64(USER.emailB64);

export type ContactLink =
  | { kind: "email"; label: string; emailB64: string }
  | {
      kind: "link";
      label: string;
      href: string;
      hint: string;
      external: boolean;
    };

export const contactLinks: ContactLink[] = [
  { emailB64: USER.emailB64, kind: "email", label: "Email me" },
  ...(site.calendar
    ? [
        {
          external: true,
          hint: "cal.com",
          kind: "link" as const,
          href: site.calendar,
          label: "Book a 20-min call",
        },
      ]
    : []),
  ...SOCIAL_LINKS.map((link) => ({
    external: true,
    hint: link.handle,
    href: link.href,
    kind: "link" as const,
    label: link.title,
  })),
];
