import { HeartIcon } from "@phosphor-icons/react";
import { useMemo } from "react";

import { PromptMark } from "@/components/brand/logo";
import { EXTERNAL } from "@/components/site/external";
import { NewTabNote } from "@/components/site/external-note";
import { SOURCE_CODE_GITHUB_URL } from "@/config/site";
import { useSounds } from "@/lib/sound";

const readYear = () => new Date().getFullYear();

const CurrentYear = () => {
  const year = useMemo(() => readYear(), []);

  return year;
};

const LINK =
  "rounded-sm underline-offset-4 transition-colors hover:text-foreground hover:underline";

export const SiteFooter = () => {
  const { hoverProps } = useSounds();

  return (
    <footer className="max-w-site mx-auto px-5 pt-14 pb-32 md:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-label text-muted-foreground flex items-center gap-2 font-mono">
          <PromptMark className="text-foreground h-3.5 w-auto" />
          designed &amp; built with
          <HeartIcon
            aria-hidden
            className="un-heartbeat text-love size-4"
            weight="fill"
          />
          <span className="sr-only">love</span>
          by usama nasar
        </p>
        <nav aria-label="Footer">
          <ul className="text-caption text-muted-foreground flex flex-wrap items-center gap-x-2 font-mono">
            <li>
              <a className={LINK} href="/rss.xml" {...hoverProps}>
                rss
              </a>
            </li>
            <li aria-hidden>·</li>
            <li>
              <a className={LINK} href="/llms.txt" {...hoverProps}>
                llms.txt
              </a>
            </li>
            <li aria-hidden>·</li>
            <li>
              <a className={LINK} href="/sitemap.xml" {...hoverProps}>
                sitemap
              </a>
            </li>
            <li aria-hidden>·</li>
            <li>
              <a
                className={LINK}
                href={SOURCE_CODE_GITHUB_URL}
                {...EXTERNAL}
                {...hoverProps}
              >
                source
                <NewTabNote />
              </a>
            </li>
            <li aria-hidden>·</li>
            <li suppressHydrationWarning>
              © <CurrentYear />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};
