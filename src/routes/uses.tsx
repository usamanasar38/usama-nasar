import { createFileRoute } from "@tanstack/react-router";

import { EXTERNAL } from "@/components/site/external";
import { NewTabNote } from "@/components/site/external-note";
import { UsesGroup } from "@/components/uses/uses-group";
import {
  formatPeriodDate,
  periodDateTime,
} from "@/features/portfolio/lib/format";
import { getUsesData } from "@/lib/portfolio.functions";
import { seo } from "@/lib/seo";
import { useSounds } from "@/lib/sound";

const JUMP =
  "text-small hover:bg-muted inline-flex h-8 items-center rounded-full border px-3.5 transition-colors duration-150";

const LINK = "text-brand underline-offset-4 hover:underline";

const Uses = () => {
  const { groups, photo, updated } = Route.useLoaderData();
  const { hoverProps } = useSounds();

  return (
    <div className="max-w-site mx-auto px-5 pt-14 md:px-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-h1">Uses</h1>
        <p className="text-lead text-muted-foreground">
          The hardware, apps, tools and services I use day to day. A living
          document: it changes when my setup does.
        </p>
        <p className="text-caption text-muted-foreground font-mono">
          last updated{" "}
          <time dateTime={periodDateTime(updated)}>
            {formatPeriodDate(updated).toLowerCase()}
          </time>{" "}
          · more setups on{" "}
          <a className={LINK} href="https://uses.tech" {...EXTERNAL}>
            uses.tech
            <NewTabNote />
          </a>
        </p>
      </header>

      <nav aria-label="Jump to a section" className="mt-8">
        <ul className="flex flex-wrap gap-2">
          {groups.map((group) => (
            <li key={group.key}>
              <a className={JUMP} href={`#${group.key}`} {...hoverProps}>
                {group.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {photo === undefined ? null : (
        <img
          alt={photo.alt}
          className="mt-10 w-full rounded-xl border object-cover"
          decoding="async"
          height={photo.height}
          fetchPriority="high"
          src={photo.src}
          width={photo.width}
        />
      )}

      {groups.map((group) => (
        <UsesGroup group={group} key={group.key} />
      ))}
    </div>
  );
};

export const Route = createFileRoute("/uses")({
  loader: async () => await getUsesData(),
  head: ({ loaderData }) => {
    const head = seo({
      description:
        "The hardware, apps, AI tools and services Usama Nasar uses day to day: machines, desk setup, editor, terminal, browsers and more.",
      markdownPath: "/uses.md",
      path: "/uses",
      title: "Uses",
    });

    return loaderData
      ? {
          ...head,
          scripts: [
            { children: loaderData.jsonLd, type: "application/ld+json" },
          ],
        }
      : head;
  },
  component: Uses,
});
