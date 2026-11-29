import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Link, useRouterState } from "@tanstack/react-router";

import { Logo } from "@/components/brand/logo";
import { useSearch } from "@/components/search/search-provider";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { useSounds } from "@/lib/sound";

const NAV_SOON =
  "inline-flex h-9 cursor-not-allowed items-center rounded-full px-3.5 text-small text-muted-foreground";

const NAV_LINK =
  "inline-flex h-9 items-center rounded-full px-3.5 text-small text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground aria-[current=page]:text-foreground";

export const SiteHeader = () => {
  const pending = useRouterState({
    select: (state) => state.status === "pending",
  });

  const { openSearch, prefetchProps } = useSearch();
  const { hoverProps } = useSounds();

  return (
    <header className="bg-background/80 sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-site mx-auto flex h-16 items-center justify-between gap-4 px-5 md:px-6">
        <Link
          aria-label="Usama Nasar, home"
          className="group -mx-1 flex h-11 items-center gap-2.5 rounded-full px-1"
          to="/"
          {...hoverProps}
        >
          <Logo
            animate
            className="text-foreground group-hover:text-brand size-[26px] transition-colors duration-150"
            pending={pending}
            title=""
          />
          <span className="text-small font-mono font-medium">usama nasar</span>
        </Link>

        <span aria-live="polite" className="sr-only">
          {pending ? "Loading page" : ""}
        </span>

        <div className="hidden items-center gap-1 md:flex">
          <nav aria-label="Main" className="flex items-center gap-1">
            <Link
              className={NAV_LINK}
              hash="projects"
              activeOptions={{ includeHash: true }}
              to="/"
              {...hoverProps}
            >
              projects
            </Link>
            <Link className={NAV_LINK} to="/writing" {...hoverProps}>
              writing
            </Link>
            <Link className={NAV_LINK} to="/uses" {...hoverProps}>
              uses
            </Link>
            <span aria-disabled="true" className={NAV_SOON}>
              experiments
              <sup className="text-micro text-brand -top-1.5 ml-0.5 font-mono">
                soon<span className="sr-only">, not available yet</span>
              </sup>
            </span>
          </nav>
          <button
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K /"
            className="text-muted-foreground text-small hover:bg-muted hover:text-foreground ml-1.5 inline-flex h-9 items-center gap-2 rounded-full border pr-1.5 pl-3 transition-colors duration-150"
            onClick={openSearch}
            type="button"
            {...prefetchProps}
            onPointerEnter={(event) => {
              prefetchProps.onPointerEnter();
              hoverProps.onPointerEnter(event);
            }}
          >
            <MagnifyingGlassIcon aria-hidden className="size-4" />
            Search
            <Kbd>⌘K</Kbd>
          </button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button
            aria-haspopup="dialog"
            aria-label="Search"
            onClick={openSearch}
            size="icon-lg"
            variant="ghost"
            {...prefetchProps}
          >
            <MagnifyingGlassIcon aria-hidden className="size-5" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
