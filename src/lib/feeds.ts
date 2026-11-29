import { absoluteUrl, SITE_INFO } from "@/config/site";
import { USER } from "@/features/portfolio/data/user";

const escapeXml = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

/** robots.txt: allow all, list the sitemap, and keep AI-crawler opt-outs one edit away. */
export const robotsTxt = () => `User-agent: *
Allow: /

# AI crawlers are allowed by default. To opt out of training crawlers,
# uncomment the blocks you want:
# User-agent: GPTBot
# Disallow: /
# User-agent: ClaudeBot
# Disallow: /
# User-agent: Google-Extended
# Disallow: /
# User-agent: CCBot
# Disallow: /
# User-agent: PerplexityBot
# Disallow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;

export interface SitemapEntry {
  path: string;
  lastmod?: string;
  priority?: number;
}

/** sitemap.xml for the given pages. */
export const sitemapXml = (entries: SitemapEntry[]) => {
  const urls = entries
    .map(
      (e) =>
        `  <url><loc>${escapeXml(absoluteUrl(e.path))}</loc>${e.lastmod === undefined || e.lastmod === "" ? "" : `<lastmod>${e.lastmod}</lastmod>`}${e.priority === undefined ? "" : `<priority>${e.priority.toFixed(1)}</priority>`}</url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
};

export interface RssItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Rendered HTML of the full post */
  html?: string;
  tags?: string[];
}

/** RSS 2.0 feed of the writing posts, with full post HTML when available. */
export const rssXml = (items: RssItem[]) => {
  const feedUrl = absoluteUrl("/rss.xml");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
  <title>${escapeXml(`${SITE_INFO.name} — Writing`)}</title>
  <link>${absoluteUrl("/writing")}</link>
  <description>${escapeXml(USER.bio)}</description>
  <language>en</language>
  <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>
${items
  .map((i) => {
    const url = absoluteUrl(`/writing/${i.slug}`);

    return `  <item>
    <title>${escapeXml(i.title)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <pubDate>${new Date(i.date).toUTCString()}</pubDate>
    <description>${escapeXml(i.description)}</description>
${(i.tags ?? []).map((t) => `    <category>${escapeXml(t)}</category>`).join("\n")}
${i.html === undefined || i.html === "" ? "" : `    <content:encoded><![CDATA[${i.html.replaceAll("]]>", "]]]]><![CDATA[>")}]]></content:encoded>`}
  </item>`;
  })
  .join("\n")}
</channel>
</rss>
`;
};
