import { EXTERNAL } from "@/components/site/external";
import { NewTabNote } from "@/components/site/external-note";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import type { UsesGroupData } from "@/lib/portfolio.functions";
import { useSounds } from "@/lib/sound";

type UsesItemData = UsesGroupData["items"][number];

const NAME =
  "text-foreground font-semibold underline decoration-foreground/30 underline-offset-4 transition-decoration duration-150 hover:decoration-foreground";

const UsesItem = ({ item }: { item: UsesItemData }) => {
  const { hoverProps } = useSounds();
  const linked = item.href !== undefined && item.href !== "";

  return (
    <li className="pl-1">
      {linked ? (
        <a className={NAME} href={item.href} {...EXTERNAL} {...hoverProps}>
          {item.title}
          <NewTabNote />
        </a>
      ) : (
        <span className="text-foreground font-semibold">{item.title}</span>
      )}
      {item.status === undefined ? null : (
        <Badge className="mx-1.5 -my-1 align-middle" variant="chip">
          {item.status}
        </Badge>
      )}
      {" — "}
      {item.description}
    </li>
  );
};

/** One /uses group: a `SectionHeading` and a bulleted list of one-sentence entries. */
export const UsesGroup = ({ group }: { group: UsesGroupData }) => (
  <section
    aria-labelledby={`h-${group.key}`}
    className="mt-14 md:mt-16"
    id={group.key}
  >
    <SectionHeading anchor={group.key} id={`h-${group.key}`}>
      {group.title}
    </SectionHeading>
    <ul className="text-body text-muted-foreground marker:text-muted-foreground max-w-reading flex list-disc flex-col gap-3 pl-5">
      {group.items.map((item) => (
        <UsesItem item={item} key={item.key} />
      ))}
    </ul>
  </section>
);
