import { NotebookIcon, RssSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { PostCard } from "@/components/writing/post-card";
import { getWritingIndex } from "@/lib/posts";
import { seo } from "@/lib/seo";
import { useSounds } from "@/lib/sound";
import { cn } from "@/lib/utils";

const WRITING_SEARCH = z.object({
  tag: z.string().min(1).optional().catch(undefined),
});

const FILTER =
  "inline-flex h-8 items-center rounded-full border px-3.5 text-small transition-colors duration-150 hover:bg-muted aria-[current=page]:border-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background";

const WritingIndex = () => {
  const { posts, tags, tag } = Route.useLoaderData();
  const tagged = tag !== undefined && tag !== "";
  const { hoverProps } = useSounds();

  return (
    <div className="max-w-site mx-auto px-5 pt-14 md:px-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-h1">Writing</h1>
        <p className="text-lead text-muted-foreground">
          Notes on frontend architecture, performance and the work behind it.{" "}
          <a
            className="text-brand inline-flex items-center gap-1 underline-offset-4 hover:underline"
            href="/rss.xml"
          >
            <RssSimpleIcon aria-hidden className="size-4" />
            RSS
          </a>
        </p>
      </header>

      {tags.length > 0 ? (
        <nav aria-label="Filter posts by tag" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link
                activeOptions={{ includeSearch: true }}
                className={FILTER}
                replace
                search={{}}
                to="/writing"
                {...hoverProps}
              >
                all
              </Link>
            </li>
            {tags.map((name) => (
              <li key={name}>
                <Link
                  activeOptions={{ includeSearch: true }}
                  className={FILTER}
                  replace
                  search={{ tag: name }}
                  to="/writing"
                  {...hoverProps}
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {posts.length > 0 ? (
        <div className="mt-10 grid gap-x-4 gap-y-10 md:grid-cols-2">
          {posts.map((post, index) => (
            <PostCard
              as="h2"
              key={post.slug}
              post={post}
              priority={index === 0}
            />
          ))}
        </div>
      ) : (
        <Empty className="mt-10">
          <EmptyHeader>
            <EmptyMedia>
              {tagged ? (
                <Logo className="text-foreground size-16" title="" />
              ) : (
                <NotebookIcon
                  aria-hidden
                  className="text-muted-foreground size-10"
                />
              )}
            </EmptyMedia>
            <EmptyTitle>
              {tagged ? `No posts tagged ${tag} yet.` : "No posts yet."}
            </EmptyTitle>
            <EmptyDescription>
              {tagged
                ? "Try another tag or see everything."
                : "The first one is on its way."}
            </EmptyDescription>
          </EmptyHeader>
          {tagged ? (
            <EmptyContent>
              <Link
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" })
                )}
                replace
                search={{}}
                to="/writing"
              >
                Clear filter
              </Link>
            </EmptyContent>
          ) : null}
        </Empty>
      )}
    </div>
  );
};

export const Route = createFileRoute("/writing/")({
  validateSearch: WRITING_SEARCH,
  loaderDeps: ({ search }) => ({ tag: search.tag }),
  loader: async ({ deps: { tag } }) => await getWritingIndex({ data: { tag } }),
  head: ({ loaderData }) => {
    const head = seo({
      description:
        "Writing by Usama Nasar on frontend architecture, performance, SSR and the work behind them.",
      path: "/writing",
      title: "Writing",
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
  component: WritingIndex,
});
