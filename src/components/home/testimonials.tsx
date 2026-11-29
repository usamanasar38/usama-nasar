import { LinkedinLogoIcon } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";

import { EXTERNAL } from "@/components/site/external";
import { NewTabNote } from "@/components/site/external-note";
import { SectionHeading } from "@/components/site/section-heading";
import { isPlaceholder } from "@/content/site";
import {
  TESTIMONIALS,
  TESTIMONIALS_URL,
} from "@/features/portfolio/data/testimonials";
import type {
  Testimonial,
  TestimonialPlatform,
} from "@/features/portfolio/types/testimonials";
import { useSounds } from "@/lib/sound";

const MIN_CARDS_PER_COPY = 4;
const SPLIT_FROM = 4;

const PLATFORMS: Record<TestimonialPlatform, { icon: Icon; label: string }> = {
  linkedin: { icon: LinkedinLogoIcon, label: "LinkedIn" },
};

const VISIBLE = TESTIMONIALS.filter((item) => !isPlaceholder(item.authorName));

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

const Avatar = ({ item }: { item: Testimonial }) => {
  if (item.authorAvatar === undefined) {
    return (
      <span
        aria-hidden
        className="bg-muted text-muted-foreground text-caption grid size-10 shrink-0 place-items-center rounded-full border font-mono"
      >
        {initials(item.authorName)}
      </span>
    );
  }

  return (
    <img
      alt=""
      className="size-10 shrink-0 rounded-full border object-cover grayscale transition duration-300 group-hover/card:grayscale-0 motion-reduce:transition-none"
      decoding="async"
      height={40}
      loading="lazy"
      src={item.authorAvatar}
      width={40}
    />
  );
};

const TestimonialCard = ({
  item,
  focusable,
}: {
  item: Testimonial;
  focusable: boolean;
}) => {
  const { hoverProps } = useSounds();
  const platform = PLATFORMS[item.platform];
  const PlatformIcon = platform.icon;

  return (
    <figure className="group/card bg-background hover:bg-muted has-focus-visible:outline-ring relative flex h-full w-[min(24rem,80vw)] flex-col gap-4 rounded-xl border p-5 transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
      <PlatformIcon
        aria-hidden
        className="text-muted-foreground group-hover/card:text-foreground absolute top-5 right-5 size-[18px] transition-colors duration-150"
      />
      <blockquote className="text-small text-foreground grow pr-7 text-pretty">
        <p className="line-clamp-3">“{item.excerpt ?? item.quote}”</p>
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <Avatar item={item} />
        <span className="min-w-0">
          <a
            className="text-small block font-semibold focus-visible:outline-none"
            href={item.url}
            tabIndex={focusable ? undefined : -1}
            {...EXTERNAL}
            {...hoverProps}
          >
            <span aria-hidden className="absolute inset-0 rounded-xl" />
            {item.authorName}
            <span className="sr-only">
              : recommendation on {platform.label}
            </span>
            <NewTabNote />
          </a>
          {item.authorTagline === undefined ? null : (
            <span className="text-caption text-muted-foreground block truncate">
              {item.authorTagline}
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
};

const CardList = ({
  items,
  copy,
  originals,
}: {
  items: Slot[];
  copy: number;
  originals: number;
}) => {
  const duplicate = copy > 0;

  return (
    <ul
      aria-hidden={duplicate ? true : undefined}
      className={`flex shrink-0 gap-4 pr-4 ${duplicate ? "motion-reduce:hidden" : ""}`}
    >
      {items.map(({ item, slot }, index) => {
        const original = !duplicate && index < originals;

        return (
          <li
            aria-hidden={original ? undefined : true}
            className={original ? "flex" : "flex motion-reduce:hidden"}
            key={`${copy}-${slot}`}
          >
            <TestimonialCard focusable={original} item={item} />
          </li>
        );
      })}
    </ul>
  );
};

interface Slot {
  slot: string;
  item: Testimonial;
}

const fillCopy = (items: Testimonial[]) => {
  const repeats = Math.ceil(MIN_CARDS_PER_COPY / items.length);

  return Array.from({ length: repeats }, (_, repeat) =>
    items.map(
      (item) => ({ item, slot: `${repeat}-${item.key}` }) satisfies Slot
    )
  ).flat();
};

const MarqueeRow = ({
  items,
  reverse = false,
  mirror = false,
}: {
  items: Testimonial[];
  reverse?: boolean;
  mirror?: boolean;
}) => {
  const copy = fillCopy(items);
  const originals = mirror ? 0 : items.length;

  return (
    <div
      aria-hidden={mirror ? true : undefined}
      className={`un-marquee-row -mx-5 overflow-hidden mask-x-from-90% px-5 py-1 motion-reduce:overflow-x-auto motion-reduce:mask-none md:-mx-6 md:px-6 ${mirror ? "motion-reduce:hidden" : ""}`}
    >
      <div
        className={`un-marquee flex w-max ${reverse ? "un-marquee-reverse" : ""}`}
        style={{ "--marquee-cards": copy.length }}
      >
        <CardList copy={0} items={copy} originals={originals} />
        <CardList copy={1} items={copy} originals={originals} />
      </div>
    </div>
  );
};

/**
 * Testimonials in two rows that drift in opposite directions. With fewer than four,
 * both rows show every card and the second is hidden from assistive tech. Cards whose
 * author is still a `[BRACKETS]` placeholder are left out. Reduced motion: one still,
 * scrollable row.
 */
export const Testimonials = () => {
  if (VISIBLE.length === 0) {
    return null;
  }

  const split = VISIBLE.length >= SPLIT_FROM;

  const first = split ? VISIBLE.filter((_, index) => index % 2 === 0) : VISIBLE;

  const second = split
    ? VISIBLE.filter((_, index) => index % 2 === 1)
    : VISIBLE.toReversed();

  return (
    <section
      aria-labelledby="h-testimonials"
      className="mt-16 md:mt-20"
      id="testimonials"
    >
      <SectionHeading
        anchor="testimonials"
        id="h-testimonials"
        link={{ href: TESTIMONIALS_URL, label: "On LinkedIn" }}
      >
        Testimonials
      </SectionHeading>
      <div className="flex flex-col gap-4">
        <MarqueeRow items={first} />
        <MarqueeRow items={second} mirror={!split} reverse />
      </div>
    </section>
  );
};
