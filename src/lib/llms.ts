import { absoluteUrl } from "@/config/site";
import { llmsFullTxt, llmsTxt } from "@/features/portfolio/lib/markdown";
import { publishedPosts } from "@/lib/posts.server";

const posts = () =>
  publishedPosts().flatMap((post) =>
    post.draft
      ? []
      : [
          {
            date: post.date.slice(0, 10),
            description: post.description,
            raw: post.raw,
            slug: post.slug,
            title: post.title,
          },
        ]
  );

export const buildLlmsTxt = () => llmsTxt(posts());

export const buildLlmsFullTxt = () => llmsFullTxt(posts());

/** "/writing/<slug>.md": a small frontmatter header plus the post's markdown source. */
export const postMarkdown = (post: ReturnType<typeof publishedPosts>[number]) =>
  `---
title: ${JSON.stringify(post.title)}
description: ${JSON.stringify(post.description)}
date: ${post.date.slice(0, 10)}${post.updated === undefined ? "" : `\nupdated: ${post.updated.slice(0, 10)}`}
tags: [${post.tags.join(", ")}]
url: ${absoluteUrl(`/writing/${post.slug}`)}
author: Usama Nasar
---

# ${post.title}

${post.raw.trim()}
`;
