import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

import {
  blogJsonLd,
  blogPostingJsonLd,
  breadcrumbListJsonLd,
} from "@/config/json-ld";
import { coverUrl } from "@/lib/covers";
import { allTags, publishedPosts, summarise } from "@/lib/posts.server";
import { jsonLdScript } from "@/lib/seo";

export type { PostSummary } from "@/lib/posts.server";

const ogImage = (post: { slug: string; cover?: string }) =>
  coverUrl(post.cover) ?? `/og/${post.slug}.png`;

/** Published post summaries, for the search palette. Runs on the server only. */
export const getPosts = createServerFn({ method: "GET" }).handler(() =>
  publishedPosts().map(summarise)
);

/** Posts for /writing, optionally filtered by tag, with the Blog JSON-LD. */
export const getWritingIndex = createServerFn({ method: "GET" })
  .validator((input: { tag?: string }) => input)
  .handler(({ data }) => {
    const tags = allTags();

    const tag =
      data.tag !== undefined && tags.includes(data.tag) ? data.tag : undefined;

    const all = publishedPosts();

    const posts = all.flatMap((post) =>
      tag === undefined || post.tags.includes(tag) ? [summarise(post)] : []
    );

    const jsonLd = jsonLdScript(
      blogJsonLd(
        all.map((post) => ({ ...summarise(post), image: ogImage(post) }))
      )
    ).children;

    return { jsonLd, posts, tag, tags };
  });

/** One post with its body, neighbours and JSON-LD; 404s for unknown slugs. */
export const getPost = createServerFn({ method: "GET" })
  .validator((input: { slug: string }) => input)
  .handler(({ data }) => {
    const posts = publishedPosts();
    const index = posts.findIndex((post) => post.slug === data.slug);
    const post = posts[index];

    if (post === undefined) {
      // oxlint-disable-next-line typescript/only-throw-error -- TanStack Router's notFound() is designed to be thrown
      throw notFound();
    }

    const newer = posts[index - 1];
    const older = posts[index + 1];
    const image = ogImage(post);

    return {
      ...summarise(post),
      body: post.body,
      headings: post.headings,
      image,
      jsonLd: [
        blogPostingJsonLd({ ...summarise(post), image }),
        breadcrumbListJsonLd([
          { href: "/writing", name: "Writing" },
          { href: `/writing/${post.slug}`, name: post.title },
        ]),
      ].map((item) => jsonLdScript(item).children),
      next:
        newer === undefined ? null : { slug: newer.slug, title: newer.title },
      previous:
        older === undefined ? null : { slug: older.slug, title: older.title },
    };
  });
