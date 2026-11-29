import { absoluteUrl, SITE_INFO } from "@/config/site";
import { CERTIFICATIONS } from "@/features/portfolio/data/certifications";
import { EDUCATION } from "@/features/portfolio/data/education";
import { EXPERIENCES } from "@/features/portfolio/data/experiences";
import { OPEN_SOURCE } from "@/features/portfolio/data/open-source";
import { PROJECTS } from "@/features/portfolio/data/projects";
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links";
import { TECH_STACK } from "@/features/portfolio/data/tech-stack";
import { USER } from "@/features/portfolio/data/user";
import { USES, USES_UPDATED } from "@/features/portfolio/data/uses";
import {
  formatPeriod,
  formatPeriodDate,
} from "@/features/portfolio/lib/format";

/**
 * A post as the llms.txt routes need it. The markdown versions of each portfolio
 * section below are served by /about.md, /experience.md, /projects.md, /education.md,
 * /recognition.md, /llms.txt and /llms-full.txt, for LLMs and AI search.
 */
export interface LlmsPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Raw markdown body, only needed for llms-full.txt */
  raw?: string;
}

const CORE_CATEGORIES = new Set(["Frontend", "Styling"]);

const when = (value: string | undefined, render: (value: string) => string) =>
  value === undefined || value === "" ? "" : render(value);

const groupBy = <T>(items: T[], key: (item: T) => string) => {
  const map = new Map<string, T[]>();

  for (const item of items) {
    const group = key(item);

    map.set(group, [...(map.get(group) ?? []), item]);
  }

  return [...map.entries()];
};

const currentRole = () => {
  const company = EXPERIENCES.find((e) => e.isCurrentEmployer === true);
  const position = company?.positions[0];

  return position === undefined || company === undefined
    ? undefined
    : `${position.title} · ${company.companyName} (${formatPeriod(position.employmentPeriod)})`;
};

const coreStack = () =>
  TECH_STACK.flatMap((t) =>
    t.isFeatured === true && CORE_CATEGORIES.has(t.categories[0] ?? "")
      ? [t.title]
      : []
  ).join(", ");

const atAGlance = () => {
  const role = currentRole();

  const facts = [
    `Role: ${USER.jobTitle}`,
    "Experience: 7+ years",
    `Based in: ${USER.address} (${USER.timeZone}, UTC+5)`,
    ...(role === undefined ? [] : [`Currently: ${role}`]),
    `Open to work: ${USER.availableForWork ? "yes, senior frontend roles and contracts" : "no"}`,
    `Core stack: TypeScript, ${coreStack()}`,
    `Contact card (email, phone): ${absoluteUrl("/vcard")}`,
    `Website: ${SITE_INFO.url}`,
  ];

  return facts.map((fact) => `- ${fact}`).join("\n");
};

/** /about.md: bio, key facts, links and the grouped tech stack. */
export const aboutMarkdown = () => `# About ${USER.displayName}

${USER.jobTitle} · ${USER.address}

${USER.bio}

## At a glance

${atAGlance()}

## Summary

${USER.about.trim()}

## Links

- Website: ${SITE_INFO.url}
- Contact card (email, phone): ${absoluteUrl("/vcard")}
${SOCIAL_LINKS.map((s) => `- ${s.title}: ${s.href}`).join("\n")}
- Résumé: ${USER.resume.default}

## Tech stack

${groupBy(TECH_STACK, (t) => t.categories[0] ?? "Other")
  .map(
    ([category, items]) =>
      `- ${category}: ${items.map((t) => t.title).join(", ")}`
  )
  .join("\n")}
`;

/** /experience.md: every position with its period, location and outcomes. */
export const experienceMarkdown = () => `# Experience

${EXPERIENCES.flatMap((company) =>
  company.positions.map((position) => {
    const where = [company.location, company.locationType]
      .filter((part) => part !== undefined && part !== "")
      .join(" · ");

    const skills = position.skills?.join(", ") ?? "N/A";

    return `## ${position.title} | ${company.companyName}

Duration: ${formatPeriod(position.employmentPeriod)}${when(where, (v) => `\n\nLocation: ${v}`)}${when(company.companyWebsite, (v) => `\n\nWebsite: ${v}`)}

Skills: ${skills}

${position.description?.trim() ?? ""}`;
  })
).join("\n\n")}
`;

const projectCompany = (experienceId?: string) => {
  const company = EXPERIENCES.find((e) => e.id === experienceId);
  const title = company?.positions[0]?.title;

  if (company === undefined) {
    return "";
  }

  return title === undefined
    ? company.companyName
    : `${company.companyName}, as ${title}`;
};

/** /projects.md: projects, where they were built, and open-source work. */
export const projectsMarkdown = () => `# Projects

${PROJECTS.map(
  (p) => `## ${p.title}

Period: ${formatPeriod(p.period)}${when(projectCompany(p.experienceId), (v) => `\n\nBuilt at: ${v}`)}${when(p.link, (v) => `\n\nLink: ${v}`)}

Skills: ${p.skills.join(", ")}

${p.description?.trim() ?? ""}`
).join("\n\n")}

# Open source

${OPEN_SOURCE.map(
  (o) => `## ${o.project} — ${o.title}${when(o.highlight, (v) => ` (${v})`)}

Repository: ${o.repo}

${o.description}`
).join("\n\n")}
`;

/** /education.md: degrees with school, period and location. */
export const educationMarkdown = () => `# Education

${EDUCATION.map(
  (
    e
  ) => `## ${[e.degree, e.fieldOfStudy].filter((part) => part !== undefined && part !== "").join(" in ")} | ${e.school}

Duration: ${formatPeriod(e.period)}${when(e.location, (v) => `\n\nLocation: ${v}`)}${when(e.description, (v) => `\n\n${v.trim()}`)}`
).join("\n\n")}
`;

/** /recognition.md: certifications, courses and open-source contributions. */
export const recognitionMarkdown = () => `# Recognition

## Certifications and courses

${CERTIFICATIONS.map(
  (c) =>
    `- ${c.title} — ${c.issuer}${when(c.instructor, (v) => ` (${v})`)}, ${c.issueDate}${when(c.credentialURL, (v) => ` · ${v}`)}${when(c.description, (v) => `\n  ${v}`)}`
).join("\n")}

## Open source

${OPEN_SOURCE.map((o) => `- ${o.project}${when(o.highlight, (v) => ` (${v})`)}: ${o.repo}`).join("\n")}
`;

/** /uses.md: day-to-day apps, tools and hardware. */
export const usesMarkdown = () => `# Uses

The hardware, apps, tools and services I use day to day. A living document, last updated ${formatPeriodDate(USES_UPDATED)}.

${USES.map(
  (group) =>
    `## ${group.title}\n\n${group.items
      .map(
        (item) =>
          `- ${item.href === undefined ? item.title : `[${item.title}](${item.href})`}${when(item.status, (v) => ` · ${v}`)}: ${item.description}`
      )
      .join("\n")}`
).join("\n\n")}
`;

/** llmstxt.org shape: H1, blockquote summary, then link lists. */
export const llmsTxt = (posts: LlmsPost[]) => `# ${SITE_INFO.name}

> ${USER.jobTitle} with 7+ years of experience, based in ${USER.address}. ${USER.bio}

${atAGlance()}

## Pages

- [About](${absoluteUrl("/about.md")}): Who I am, my tech stack, and how to reach me.
- [Experience](${absoluteUrl("/experience.md")}): Roles, teams and measurable outcomes.
- [Projects](${absoluteUrl("/projects.md")}): Selected projects and open-source work.
- [Education](${absoluteUrl("/education.md")}): Degree.
- [Recognition](${absoluteUrl("/recognition.md")}): Certifications, courses and open-source contributions.
- [Uses](${absoluteUrl("/uses.md")}): Apps, tools and hardware I use day to day.
- [Writing](${absoluteUrl("/writing")}): Posts, newest first.
- [Everything as one file](${absoluteUrl("/llms-full.txt")})

## Writing

${posts.length > 0 ? posts.map((p) => `- [${p.title}](${absoluteUrl(`/writing/${p.slug}.md`)}): ${p.description}`).join("\n") : "- No posts yet."}

## Optional

${SOCIAL_LINKS.map((s) => `- [${s.title}](${s.href})`).join("\n")}
- [Résumé](${USER.resume.default})
`;

/** /llms-full.txt: every section and every post body in one file. */
export const llmsFullTxt = (posts: LlmsPost[]) =>
  [
    aboutMarkdown(),
    experienceMarkdown(),
    projectsMarkdown(),
    educationMarkdown(),
    recognitionMarkdown(),
    usesMarkdown(),
    "# Writing\n",
    ...posts.map(
      (p) =>
        `## ${p.title}\n\n${p.date} · ${absoluteUrl(`/writing/${p.slug}`)}\n\n${(p.raw ?? p.description).trim()}\n`
    ),
  ].join("\n");
