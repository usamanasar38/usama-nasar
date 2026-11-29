# 03 · Components

Build every component from these specs with the tokens in `02-foundations.md`. Where a component comes from a registry, it's marked **[shadcn: name]**, **[kibo: name]** or **[custom]**; install commands are in `07-registries.md`. Suggested file paths are given as `→ path`. Every interactive element plays `hover` on pointer enter and the listed sound on activation (`useSounds()` from `src/lib/sound.tsx`).

## Header [custom] → `src/components/site/site-header.tsx`

- Sticky, `h-16`, `bg-background/80 backdrop-blur-md`, **no bottom border**, inner `max-w-site`.
- Left: name lockup (`<Logo animate pending>` + "usama nasar" in mono). Hover turns the wave `text-brand`.
- Right ≥ md: `projects · writing · uses` pill links, then a disabled `experiments` item (muted text, `cursor-not-allowed`, no link, `aria-disabled`) with a superscript "soon" (`<sup>`, `text-micro font-mono text-brand`, not a badge) until the page exists, a pill search trigger ("Search" + `⌘K`), theme toggle.
- Right < md: search icon + theme toggle. Navigation lives in the dock.
- Theme toggle plays `on` (to light) / `off` (to dark).

## Section heading [custom] → `src/components/site/section-heading.tsx` {#section-heading}

`<SectionHeading id="h-experience" anchor="experience" count={4}>Experience</SectionHeading>`

- `<h2 class="text-section">` whose text is a plain `<a href="#anchor">`, so clicking a heading moves the URL to that section's hash. The enclosing `<section>` has `id={anchor}`.
- Optional count right after the title: `<sup>` mono caption, muted, `(11)`. Used on Experience, Projects and Recognition.
- Copy-link button after the heading: 28px ghost circle (`after:-inset-2` hit area), `LinkSimpleIcon`. Hidden (`opacity-0`) until the heading row is hovered or the button has keyboard focus; hidden entirely on coarse pointers (`pointer-coarse:hidden`), where tapping the heading does the job. Click copies `origin + pathname + #anchor`, plays `success`, swaps to a brand `CheckIcon` for 1.8s (`IconSwap`) and announces "Link copied" in a polite live region.
- Optional right side: a link (`All posts →`).
- The section element gets `aria-labelledby` pointing at the heading id.
- No border above or below. Sections are separated by `mt-16 md:mt-20`.

## Brand figure [custom] → `src/components/home/brand-figure.tsx` {#brand-figure}

The top of the home page, above the intro (after chanhdai.com's profile figure, with our own mark).

- **Drawing:** the tile mark as 8 stacked isometric plates. Every plate is the brand tile (`rx 14` on 64) with `TILE_CUT_PATH` cut through it, drawn from the brand paths in `logo.tsx` under `matrix(0.866 0.5 -0.866 0.5 0 0)` and `scale(2.2)`; nothing is redrawn. viewBox `0 0 480 240`, full width. 1px non-scaling outlines in `--iso-line` (foreground 24% into background), a hatched top face and dashed isometric guide lines in `--iso-soft` (11%). Monochrome in both themes.
- **Press:** the figure is one `<button aria-label="Press the logo">` (keyboard, mouse and touch). `:active` squashes the plates from 6px to 3px apart (120ms `--ease-out-quad`) and they settle back in 350ms `--ease-out-quint`; click plays `press` (soundcn `metal-click`). Under reduced motion the squash is instant.
- **Glow:** a radial gradient on the top plate's edges follows the pointer (mapped into the tile's own coordinates with `getScreenCTM`, eased 25% per frame, clamped to the tile). Only on `(hover: hover) and (pointer: fine)`, only while the figure is on screen (IntersectionObserver), never under reduced motion.
- No entrance animation; the server HTML is the final drawing.

## Hero / intro [shadcn: avatar, badge]

- Row (stacks below md): avatar `size-28 rounded-full border` (`<img width=112 height=112 fetchpriority="high">`, AVIF), then badge, `text-display` name (56px max on this layout), role line (`text-lead font-medium text-foreground`).
- Intro paragraph below: `text-lead text-muted-foreground max-w-[640px]` with an inline brand link.
- Social chips below that.
- **Availability badge:** pill `h-7 px-3 bg-brand-subtle text-brand-subtle-foreground font-mono text-caption` with a 6px `bg-status` dot. Hidden when `site.availableForWork` is false.

## Chips (social, stack, tag filter) [shadcn: button / badge variants]

- **Social chip:** link, `h-9 rounded-full border pl-3 pr-3.5 gap-2 text-small` + 16px Phosphor icon. Hover `bg-muted`.
- **Badge size (shared):** availability badge, stack chips and tags are all `<Badge>`: `h-7 rounded-full px-3 gap-1.5 text-caption`, 14px icons. Only the variant (fill, border, font) differs.
- **Stack chip:** `<li>` holding `<Badge variant="chip" render={<a href>}>` (hairline border) + `<TechIcon className="size-3.5" />`. Links to the tool's official site in a new tab (`EXTERNAL` + `NewTabNote`); hover `bg-muted` comes from the `chip` variant (`[a]:hover:bg-muted`). Group names above each row in `font-mono text-caption text-muted-foreground`.
- **Tag:** `<Badge variant="tag">`: `bg-muted font-mono text-muted-foreground`, lowercase.
- **Filter chip** (/writing): a `<Link>` to `/writing?tag=x` (crawlable, shareable), `h-8 rounded-full border px-3.5 text-small`; active = `bg-foreground text-background border-foreground` + `aria-current="page"`.

## Overview list [shadcn: item]

`<dl>` in two columns (`md:grid-cols-2 gap-x-8 gap-y-4`). Item: 36px `rounded-full bg-muted` icon disc + `<dt>` (mono micro, muted) over `<dd>` (15px, truncated).

- Facts, in order: role (`USER.jobTitle`), experience (from `USER.about`), based in (`USER.address`), local time, email (`mailto:`), phone (`tel:`, shown as `+92 304 232 3349`). Email and phone are brand links.
- **Spam-protected email and phone:** `USER.emailB64` / `USER.phoneNumberB64` stay base64 in the server HTML. Render them only with `ProtectedLink` / `ProtectedText` (`src/components/site/protected.tsx`): the element ships empty, a blocking inline script right after it decodes the text and `href` before first paint, and React renders the decoded value after hydration (`useIsClient`). Clipboard and `mailto:` actions decode on interaction (`readEmail()`). The same applies to the intro email chip and the contact "Email me" row. JSON-LD, `llms.txt` and the `.md` twins don't include the address; they link `/vcard`, which isn't prerendered.
- **Copy email / phone:** a 28px ghost circle after the value (`-my-1` so the row keeps its height, `after:-inset-2` for a 44px hit area), always visible. Copies the address or the E.164 number, plays `success`, swaps `CopyIcon` → brand `CheckIcon` for 1.8s (`IconSwap`) and announces "Email address copied" / "Phone number copied". Shares `useCopy()` (`src/hooks/use-copy.ts`) with the section-heading copy-link button.
- **Local time:** `useSyncExternalStore` ticking every second, formatted `h:mm AM/PM` in `USER.timeZone`, followed by the muted offset (`GMT+5`). The server snapshot is `null`, so the prerendered HTML shows `--:-- · GMT+5` and the time fills in after hydration without a mismatch.

## Experience [custom: native `<details>`] → `src/components/home/experience.tsx`

- Max **4** rows visible; the rest behind **Show all N** (see Show more).
- Each row is a native `<details name="experience">` (only one open at a time, zero JS, SSR-friendly):
  - `<summary>`: 40px company mark (see Company mark), company (16/600) over role (14 muted), dates on the right (≥ md, mono caption), `CaretDownIcon` rotating 180° when open. Hover `bg-muted rounded-xl`, padding `p-3 -mx-3`. Remove the default marker (`list-none`, `[&::-webkit-details-marker]:hidden`).
  - Content (`pl-13.5 pb-4`): bullets 15px muted, then tags.
  - First row has `open` by default. Height animates via `::details-content` (in `app.css`).
  - `onToggle` plays `expand` / `collapse`.
- Rows are separated by `gap-1`, never lines.

## Show more [custom] → `src/components/site/show-more.tsx` {#show-more}

`<ShowMore items={projects} initial={4} label="projects" render={(items) => <Grid>…</Grid>} />`

- Renders the first 4, then the rest in a wrapper that animates `grid-template-rows: 0fr → 1fr` (500ms ease-out-quint to open, 250ms to close; the rows inside don't animate), then a centred pill button "Show all N" / "Show less" with a rotating caret.
- All items are in the server HTML (good for SEO and LLMs). The hidden part is `inert` until opened.
- Button: `aria-expanded`, `aria-controls`. Opening moves focus to the first revealed link.
- Sounds: `expand` / `collapse`. Reduced motion: no transition.

## Company mark [custom] → `src/components/site/company-mark.tsx` {#company-mark}

40px `rounded-full bg-muted` disc, `aria-hidden` (the name sits next to it). Shows the logo at 24px (`rounded-md object-contain`, lazy), else the Phosphor icon, else a two-letter mono monogram.

- Logos rest **greyscale at 60% opacity** and turn to full colour and opacity (`grayscale-0 opacity-100`, 150ms) while the row is hovered or holds keyboard focus (`group-has-focus-visible`, not `focus-within`: "Show all" moves focus into the first revealed row programmatically). The opacity matters for single-colour marks (Arena), which greyscale alone can't soften. The row sets `group/item`; the transition is off under reduced motion.
- Logos are the companies' own marks, so they are exempt from the token-colour rule, but only in colour while hovered. Files: `public/images/companies/<slug>.{png,svg}`, square, ≥ 48px.

## Project row [custom: native `<details>`] → `src/components/home/projects.tsx`

A list, not cards; same anatomy as the experience row.

- `<summary>`: company mark, title (`h3`, 16/600) over the period (mono caption), a spacer for the link, `CaretDownIcon`. Hover `bg-muted rounded-xl`, `p-3 -mx-3`.
- The external link (`ArrowUpRightIcon`, `aria-label="Open {title}"`) is positioned over the spacer, outside `<summary>`, so no interactive element is nested in it.
- Content (`pl-13.5 pb-4`): first description line as a paragraph, the rest as bullets (15px muted), then tags.
- No `name`, so several rows can be open; `isExpanded` opens one by default.
- Rows `flex flex-col gap-1`. Home: featured first, max 4 + Show all.

## Post card [custom on shadcn card styles] → `src/components/writing/post-card.tsx` {#post-card}

- The whole card is one link to `/writing/$slug`.
- Cover 1200:630 (the same image is the post's OG image), `rounded-xl border overflow-hidden bg-muted`, scales to 1.02 on hover (200ms, off under reduced motion). No cover = title in mono on `bg-muted`.
- Below: title (`text-h3`, underline fades in on hover), then mono caption `Mmm d, yyyy · n min read` in a `<time dateTime>`.
- Heading level: `h3` on home (under "Writing"), `h2` on /writing.
- Grid `grid gap-x-4 gap-y-8 md:grid-cols-2`. Home shows the latest 4 + "All posts →" in the heading.
- Only the first card on /writing gets `priority` (eager + high fetch priority).

## Credential row (education, recognition) [shadcn: item]

Separate sections ("Education", "Recognition"). Row: 40px `rounded-full bg-muted` icon disc (`GraduationCapIcon` / `TrophyIcon`) + title (16/600) over org (14 muted), year on the right (mono caption).

## Contact links [custom] → `src/components/home/contact-links.tsx`

"Say hi." (`text-h2` size 48px on desktop, `text-h1` scale) + one muted line, with a pill sound toggle on the right. Then big links: index (`01`…), label `text-say`, hint (≥ md), `ArrowUpRightIcon` that nudges up-right. Hover and focus play the next note of the pentatonic run (`note(i)`); click plays `click`. No dividers between rows.

## Testimonials [custom] → `src/components/home/testimonials.tsx` {#testimonials}

- Data: `src/features/portfolio/data/testimonials.ts`, quoted verbatim, in display order. Each entry has a `platform` (today only `linkedin`; add a key and an icon to `PLATFORMS` for a new source), the full `quote`, and an optional `excerpt`: verbatim words from the quote, cuts marked with "…". An author name with `[BRACKETS]` hides the card until it's filled. `authorTagline` and `authorAvatar` are optional: no tagline when it isn't known, initials on a `bg-muted` disc when there's no photo. Avatars are 96px WebP files in `public/images/testimonials/`, never hot-linked.
- `SectionHeading` "Testimonials" with an external "On LinkedIn ↗" link to the recommendations page (`link={{ href, label }}`).
- Two rows that drift in opposite directions (`un-marquee`, see 08-motion.md). Four or more cards: alternate cards go to each row. Fewer: both rows show every card, the second reversed and `aria-hidden`. Each row repeats its cards to at least 4 per copy so the loop has no gap, and every repeat is `aria-hidden` with its link at `tabIndex={-1}`, so assistive tech and Tab reach each card once. Never `inert`: browsers drop hover and clicks on inert elements, and most cards on screen are repeats. Edges fade with `mask-x-from-90%`.
- Card: `<figure>` `rounded-xl border p-5`, `w-[min(24rem,80vw)]`, hover `bg-muted`. The excerpt (or the quote) in `text-small text-foreground`, `line-clamp-3`. Platform icon top right, 18px, muted → foreground on hover. Caption: 40px round avatar, grayscale → full colour on card hover; name, then tagline.
- The whole card is one link: the name's `<a>` carries an inset span over the card and opens `url` in a new tab (`EXTERNAL` + `NewTabNote`). Accessible name "{name}: recommendation on {platform}". Keyboard focus draws the 2px ring around the card (`has-focus-visible:outline-2`).
- Reduced motion: no animation, one still row that scrolls horizontally, repeats and the second row hidden.

## Back link `cd ..` [custom] → `src/components/site/go-back.tsx` {#go-back}

- Every page except `/`, between `<main>` and the footer, in `max-w-site` with `pt-20`. `<nav aria-label="Back">` holding one link.
- Looks like a terminal line: chevron (same stroke as `PromptMark`) · `cd ..` · underscore cursor · muted `# go back`, all `font-mono text-label text-muted-foreground`, `hover:text-foreground`, 44px tall.
- Hover / focus: the chevron nudges 2px left (200ms) and the cursor blinks (`un-blink`, motion-safe only).
- Accessible name "cd ..: go back to the previous page"; the `# go back` hint and the glyphs are `aria-hidden`.
- `href` is the parent path (`/writing/post` → `/writing`, `/uses` → `/`), so it works before hydration and in a new tab. A plain click goes back in history when the visit came from inside the site (`useCanGoBack()`), else navigates to the parent. Sound `click`.

## Dock [custom + shadcn: tooltip, kbd] → `src/components/site/dock.tsx` {#dock}

Pill toolbar `fixed bottom-6` centred, `rounded-full border bg-dock backdrop-blur-md p-1.5 shadow-lg`.

- ≥ md: pill search field (232px, opens ⌘K) · copy email (`CheckIcon` + `success` sound + live announcement) · book a call · sound toggle (`aria-pressed`, `aria-keyshortcuts="M"`, tooltip "Sound on (M)"). Toggling by click or `M` animates the icon swap; the stored value loading on hydration does not.
- < md: Home · Projects · Writing · Search, 44px circles, active = `bg-muted` + `aria-current="page"`.
- Back to top is **not** in the dock.
- **Tooltips** (≥ md) load on the first mouse-enter and share **one** `TooltipProvider` (`DockTooltipGroup`), so the first waits 400ms and the next open at once. Popups that open instantly carry Base UI's `data-instant` and skip the zoom (`data-instant:animate-none` in `tooltip.tsx`).
- Every dock control has press feedback (see Press feedback below).

## Press feedback {#press}

Hand-rolled pressables (dock buttons and links, back-to-top, intro social chips, overview copy buttons, linked stack chips) use `transition-press active:scale-97`. `transition-press` (in `app.css`) transitions only color, background, border and `scale`, 150ms on `--ease-out-quad`. The section-heading copy-link uses `transition duration-150 ease-out-quint active:scale-97` because it also fades its opacity in. `scale` is its own property, so it never fights `translate`-based animations such as back-to-top's `un-reveal`. The shared `<Button>` keeps its `active:translate-y-px`.

## Back to top [custom] → `src/components/site/back-to-top.tsx` {#back-to-top}

Floating circle, **bottom right** (`fixed right-4 bottom-4`, `md:right-6 md:bottom-6`), `size-12 rounded-full border bg-dock backdrop-blur-md shadow-lg`, `ArrowUpIcon` 18px.

- Progress ring: brand stroke, `un-progress` (CSS scroll-driven, no listener).
- Appears after ~120–400px of scroll (`un-reveal`, also CSS scroll-driven); before that it's `visibility: hidden`, so it's out of the tab order.
- Click: `rise` sound, smooth scroll (instant under reduced motion), focus to `#main`.
- On mobile it sits to the right of the centred dock; they never overlap at 360px.

## Command palette (⌘K) [shadcn: dialog, command, kbd] → `src/components/search/`

- Opens from the header, the dock, ⌘K / Ctrl+K and `/` (`src/hooks/use-search-hotkey.ts`). Plays `open`.
- Dialog `max-w-[580px] rounded-2xl`, `12vh` from the top, scrim `bg-scrim`.
- **No open/close animation** on the panel or the scrim: it's a keyboard action, so it must feel instant.
- Input row 54px with `MagnifyingGlassIcon`, placeholder "Search pages, posts, projects, actions…", pill `esc` kbd.
- Groups (mono micro labels): **pages** · **posts** (title + tags, hint: date) · **projects** · **actions** (Copy email, Book a call, Switch theme `⌘D`, Turn sound on/off) · **links**.
- Item `h-10 rounded-[10px] px-3 text-small`, icon 17px muted, selected `bg-muted`.
- Footer: `↑↓ navigate · ↵ open · esc close`.
- Index built at build time into a static JSON module; the dialog is `React.lazy` and prefetched on hover/focus of any search trigger.

## Footer [custom] → `src/components/site/site-footer.tsx`

No top border. `<PromptMark>` + "designed & built by usama nasar" · `rss · llms.txt · sitemap · source · © year`.

Below it, one mono `text-caption` muted line: "built with tanstack start · react · tailwind css · shadcn/ui · base ui · motion · hosted on vercel", each a link to the official site in a new tab (`BUILT_WITH` in the footer). Keep it in sync with the stack in AGENTS.md.

## Buttons [shadcn: button]

Variants `default` (primary fill), `outline`, `secondary`, `ghost`, `link`. Add `rounded-full` to every button (override in `components/ui/button.tsx` base classes). Never a blue button.

## Article [custom CSS + shadcn: code-block + kibo: image-zoom] {#article}

Wrap rendered markdown in `<article className="article">` (styles in `src/styles/article.css`): 17px prose, heading anchors, brand underlined links, muted list markers, hairline blockquote, inline code chip, tables in `.table-wrap`.

- **Code blocks:** map MDX `pre` (with rehype-pretty-code's `figure`/`figcaption` title) to shadcn `CodeBlock` for the header, file name and copy button. Insert the build-time highlighted HTML; never highlight on the client. Copy button: ghost circle, `CopyIcon` → `CheckIcon`, `success` sound.
- **Images:** map MDX `img` to Kibo `ImageZoom` wrapping an `<img>` with width, height, alt, `loading="lazy"`, `rounded-xl border`.

## Table of contents (post, ≥ lg) [custom]

Sticky `top-24`, "on this page" (mono micro), links 13px muted with a 1px left border; current heading `text-foreground` with a foreground border (IntersectionObserver).

## Theme toggle [custom] → `src/components/site/theme-toggle.tsx`

`useTheme()` from `src/lib/theme.ts`. Label names the target theme. Ghost icon button, 40px, growing to 44px on touch screens (`pointer-coarse:size-11`). The inline `THEME_SCRIPT` in `<head>` sets `.dark` before paint. Switching wraps the class change in `document.startViewTransition` when available (250ms cross-fade, skipped under reduced motion). Sound `on` / `off`.

- **Icon:** `ThemeIcon` (`src/components/site/theme-icon.tsx`), a 20px custom SVG: a sun (core + 8 rays) and a moon disc whose phase comes from a mask with a sliding shadow circle. Colours: scoped `sun` / `sun-edge` / `sunset` tokens (mixed with `color-mix`); the moon is `currentColor`.
  - **One angle drives the sky.** Sun and moon sit opposite each other on an arc (radius 13 viewBox units) whose horizon is the icon's bottom edge. Day is 0°, night 180°, the next day 360° (normalised to 0°), so the sky always turns the same way: bodies rise on the left (east) and set on the right (west).
  - **Everything follows height, every frame:** the sun yellows → orange and draws in its rays as it nears the horizon (and the reverse as it rises); the moon is a crescent at the horizon and full at the top (waxing as it rises, waning as it sets). Sunset and moonrise overlap, like twilight.
  - **Motion:** a critically damped spring (ω = 8, no bounce) in `requestAnimationFrame`, about 1s to settle with most of the travel in the first 0.5s. A theme change mid-flight swaps the target back to where it came from and keeps the velocity, so quick clicks reverse the scene in place. It follows `.dark` via `THEME_CHANGE_EVENT`, so ⌘K switches animate too. No React re-render per frame (styles are written to refs), no dependency.
  - **First paint:** `@utility theme-icon-*` rules in `app.css` show the static day or night pose for the `.dark` class, so the icon is right before hydration; inline styles take over after mount.
  - **Reduced motion:** the sky jumps straight to the new pose, with no movement.
- **Browser UI colour:** one `<meta name="theme-color">` sits in the root document before `THEME_SCRIPT`. The script sets it to the chosen theme's background on load and `setTheme()` updates it on every switch, so the mobile address bar follows the app's theme, not the OS.
