import { CaretDownIcon } from "@phosphor-icons/react";
import type { MouseEvent } from "react";

import { CompanyMark } from "@/components/site/company-mark";
import { InlineMarkdown } from "@/components/site/inline-markdown";
import { SectionHeading } from "@/components/site/section-heading";
import { ShowMore } from "@/components/site/show-more";
import { Badge } from "@/components/ui/badge";
import { EXPERIENCES } from "@/features/portfolio/data/experiences";
import { formatPeriod, periodDateTime } from "@/features/portfolio/lib/format";
import type { Experience } from "@/features/portfolio/types/experiences";
import { markdownLines } from "@/lib/markdown-lines";
import { useSounds } from "@/lib/sound";

const Dates = ({ experience }: { experience: Experience }) => {
  const [position] = experience.positions;

  if (position === undefined) {
    return null;
  }

  const { start, end } = position.employmentPeriod;

  const [from, to] = formatPeriod(position.employmentPeriod, "now").split(
    " — "
  );

  return (
    <span className="text-caption text-muted-foreground font-mono">
      <time dateTime={periodDateTime(start)}>{from}</time> —{" "}
      {end === undefined ? (
        to
      ) : (
        <time dateTime={periodDateTime(end)}>{to}</time>
      )}
    </span>
  );
};

const ExperienceRow = ({
  experience,
  open,
}: {
  experience: Experience;
  open: boolean;
}) => {
  const { play, hoverProps } = useSounds();
  const [position] = experience.positions;
  const skills = position?.skills ?? [];

  const onSummaryClick = (event: MouseEvent<HTMLElement>) => {
    const details = event.currentTarget.parentElement;

    if (details instanceof HTMLDetailsElement) {
      play(details.open ? "collapse" : "expand");
    }
  };

  return (
    <details className="group/exp group/item" name="experience" open={open}>
      <summary
        className="hover:bg-muted -mx-3 flex cursor-pointer list-none items-center gap-3.5 rounded-xl p-3 transition-colors duration-150 [&::-webkit-details-marker]:hidden"
        onClick={onSummaryClick}
        {...hoverProps}
      >
        <CompanyMark
          icon={experience.companyIcon}
          logo={experience.companyLogo}
          name={experience.companyName}
        />
        <span className="min-w-0 flex-1">
          <span className="text-body block font-semibold">
            {experience.companyName}
          </span>
          <span className="text-muted-foreground text-small block">
            {position?.title}
            {experience.locationType ? ` · ${experience.locationType}` : ""}
          </span>
        </span>
        <span className="hidden md:block">
          <Dates experience={experience} />
        </span>
        <CaretDownIcon
          aria-hidden
          className="text-muted-foreground ease-in-out-quint size-4 shrink-0 transition-transform duration-200 group-open/exp:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="flex flex-col gap-3 pb-4 pl-13.5">
        <span className="md:hidden">
          <Dates experience={experience} />
        </span>
        <ul className="text-detail text-muted-foreground marker:text-muted-foreground/60 flex list-disc flex-col gap-1.5 pl-4">
          {markdownLines(position?.description).map((line) => (
            <li key={line}>
              <InlineMarkdown text={line} />
            </li>
          ))}
        </ul>
        {skills.length > 0 ? (
          <ul aria-label="Skills" className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <li key={skill}>
                <Badge variant="tag">{skill}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </details>
  );
};

export const ExperienceSection = () => (
  <section
    aria-labelledby="h-experience"
    className="mt-16 md:mt-20"
    id="experience"
  >
    <SectionHeading
      anchor="experience"
      count={EXPERIENCES.length}
      id="h-experience"
    >
      Experience
    </SectionHeading>
    <ShowMore initial={4} items={EXPERIENCES} label="roles">
      {(items, part) => (
        <div
          className={
            part === "hidden"
              ? "flex flex-col gap-1 pt-1"
              : "flex flex-col gap-1"
          }
        >
          {items.map((experience, index) => (
            <ExperienceRow
              experience={experience}
              key={experience.id}
              open={part === "visible" && index === 0}
            />
          ))}
        </div>
      )}
    </ShowMore>
  </section>
);
