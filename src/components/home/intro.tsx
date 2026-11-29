import { LogoTile } from "@/components/brand/logo";
import { EXTERNAL } from "@/components/site/external";
import { NewTabNote } from "@/components/site/external-note";
import { ICONS } from "@/components/site/icons";
import type { IconName } from "@/components/site/icons";
import { ProtectedLink } from "@/components/site/protected";
import { Badge } from "@/components/ui/badge";
import { site } from "@/content/site";
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";
import { hasPublicFile } from "@/lib/public-asset";
import { useSounds } from "@/lib/sound";

interface Chip {
  label: string;
  href: string;
  icon: IconName;
}

const SOCIAL_CHIPS: Chip[] = SOCIAL_LINKS.map((link) => ({
  href: link.href,
  icon: link.name,
  label: link.title,
}));

const RESUME_CHIP: Chip = {
  href: site.resume,
  icon: "resume",
  label: "Résumé",
};

const CHIP =
  "text-small transition-press hover:bg-muted inline-flex h-9 items-center gap-2 rounded-full border pr-3.5 pl-3 active:scale-97";

const ExternalChip = ({ chip }: { chip: Chip }) => {
  const { hoverProps } = useSounds();
  const Icon = ICONS[chip.icon];

  return (
    <li>
      <a className={CHIP} href={chip.href} {...EXTERNAL} {...hoverProps}>
        <Icon aria-hidden className="size-4" />
        {chip.label}
        <NewTabNote />
      </a>
    </li>
  );
};

const EmailChip = () => {
  const { hoverProps } = useSounds();
  const Icon = ICONS.email;

  return (
    <li>
      <ProtectedLink
        className={CHIP}
        scheme="mailto"
        value={USER.emailB64}
        {...hoverProps}
      >
        <Icon aria-hidden className="size-4" />
        Email
      </ProtectedLink>
    </li>
  );
};

const Avatar = () => (
  <div className="bg-muted relative size-28 shrink-0 overflow-hidden rounded-full border">
    {hasPublicFile(USER.avatar) ? (
      <img
        alt={USER.displayName}
        className="size-full object-cover"
        decoding="async"
        fetchPriority="high"
        height={112}
        src={USER.avatar}
        width={112}
      />
    ) : (
      <div className="text-foreground grid size-full place-items-center">
        <LogoTile className="size-14" title={USER.displayName} />
      </div>
    )}
  </div>
);

export const Intro = () => (
  <section
    aria-labelledby="h-about"
    className="flex flex-col gap-5.5 pt-14"
    id="about"
  >
    <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-7">
      <Avatar />
      <div className="flex flex-col items-start gap-2.5">
        {USER.availableForWork ? (
          <Badge variant="brand">
            <span aria-hidden className="bg-status size-1.5 rounded-full" />
            available for work
          </Badge>
        ) : null}
        <h1 className="text-display" id="h-about">
          {USER.displayName}
        </h1>
        <p className="text-foreground text-lead font-medium">{USER.jobTitle}</p>
      </div>
    </div>

    <p className="text-lead text-muted-foreground max-w-[640px]">
      {USER.bio} {USER.intro}
    </p>

    <ul aria-label="Social links" className="flex flex-wrap gap-2">
      {SOCIAL_CHIPS.map((chip) => (
        <ExternalChip chip={chip} key={chip.label} />
      ))}
      <EmailChip />
      <ExternalChip chip={RESUME_CHIP} />
    </ul>
  </section>
);
