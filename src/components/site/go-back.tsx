import {
  useCanGoBack,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import type { MouseEvent } from "react";

import { useSounds } from "@/lib/sound";

const TRAILING_SEGMENT = /\/[^/]*\/?$/u;

const parentPath = (pathname: string) =>
  pathname.replace(TRAILING_SEGMENT, "") || "/";

/**
 * `> cd ..` at the foot of every page except home. Goes back in history when the visit
 * came from inside the site, else up one level. A real link, so it works before hydration.
 */
export const GoBack = () => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const router = useRouter();
  const canGoBack = useCanGoBack();
  const { hoverProps, play } = useSounds();

  if (pathname === "/") {
    return null;
  }

  const parent = parentPath(pathname);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const newTab =
      event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0;

    if (newTab) {
      return;
    }

    event.preventDefault();
    play("click");

    if (canGoBack) {
      router.history.back();

      return;
    }

    router.navigate({ href: parent }).catch(() => false);
  };

  return (
    <nav aria-label="Back" className="max-w-site mx-auto px-5 pt-20 md:px-6">
      <a
        className="group text-label text-muted-foreground hover:text-foreground -mx-3 inline-flex h-11 items-center gap-2 rounded-full px-3 font-mono transition-colors duration-150"
        href={parent}
        onClick={onClick}
        {...hoverProps}
      >
        <svg
          aria-hidden
          className="text-foreground h-3 w-auto transition-transform duration-200 group-hover:-translate-x-0.5"
          fill="none"
          focusable="false"
          stroke="currentColor"
          strokeWidth={6}
          viewBox="0 0 24 64"
        >
          <path d="M6 20L18 32L6 44" />
        </svg>
        <span>
          cd ..<span className="sr-only">: go back to the previous page</span>
        </span>
        <svg
          aria-hidden
          className="text-foreground motion-safe:group-hover:un-blink motion-safe:group-focus-visible:un-blink -ml-1 h-3 w-auto"
          fill="none"
          focusable="false"
          stroke="currentColor"
          strokeWidth={6}
          viewBox="0 0 16 64"
        >
          <path d="M2 44H14" />
        </svg>
        <span aria-hidden className="text-caption text-muted-foreground ml-2">
          # go back
        </span>
      </a>
    </nav>
  );
};
