import {
  ArrowUpRightIcon,
  SpeakerHighIcon,
  SpeakerSlashIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import type { ComponentProps } from "react";

import { EXTERNAL } from "@/components/site/external";
import { NewTabNote } from "@/components/site/external-note";
import { IconSwap } from "@/components/site/icon-swap";
import { ProtectedLink, ProtectedText } from "@/components/site/protected";
import { contactLinks } from "@/content/site";
import type { ContactLink } from "@/content/site";
import { useSounds } from "@/lib/sound";

const SoundPill = () => {
  const { enabled, toggle } = useSounds();
  const [interacted, setInteracted] = useState(false);

  return (
    <button
      aria-pressed={enabled}
      className="text-micro text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-3.5 font-mono transition-colors duration-150"
      onClick={() => {
        setInteracted(true);
        toggle();
      }}
      type="button"
    >
      <IconSwap animate={interacted} swapKey={enabled ? "on" : "off"}>
        {enabled ? (
          <SpeakerHighIcon aria-hidden className="size-4" />
        ) : (
          <SpeakerSlashIcon aria-hidden className="size-4" />
        )}
      </IconSwap>
      sound {enabled ? "on" : "off"}
    </button>
  );
};

const HINT =
  "text-caption text-muted-foreground ml-auto hidden font-mono md:block";

const ContactRow = ({
  link,
  index,
  ...handlers
}: {
  link: ContactLink;
  index: number;
} & Pick<ComponentProps<"a">, "onClick" | "onFocus" | "onPointerEnter">) => {
  const isEmail = link.kind === "email";

  const content = (
    <>
      <span
        aria-hidden
        className="text-caption text-muted-foreground w-6 shrink-0 font-mono"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="text-say decoration-foreground/0 group-hover:decoration-foreground/40 transition-decoration underline-offset-6 duration-150 group-hover:underline group-focus-visible:underline">
        {link.label}
      </span>
      {isEmail ? (
        <ProtectedText className={HINT} value={link.emailB64} />
      ) : (
        <span className={HINT}>{link.hint}</span>
      )}
      <ArrowUpRightIcon
        aria-hidden
        className="text-muted-foreground ease-out-quint group-hover:text-foreground ml-auto size-[22px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none md:ml-0"
      />
      {!isEmail && link.external ? <NewTabNote /> : null}
    </>
  );

  const className =
    "group -mx-3 flex items-center gap-4 rounded-xl px-3 py-3 md:gap-6";

  if (isEmail) {
    return (
      <ProtectedLink
        className={className}
        scheme="mailto"
        value={link.emailB64}
        {...handlers}
      >
        {content}
      </ProtectedLink>
    );
  }

  return (
    <a
      className={className}
      href={link.href}
      {...handlers}
      {...(link.external ? EXTERNAL : {})}
    >
      {content}
    </a>
  );
};

export const Contact = () => {
  const { note, play } = useSounds();

  return (
    <section aria-labelledby="h-contact" className="mt-24" id="contact">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-h1" id="h-contact">
            Say hi.
          </h2>
          <p className="text-muted-foreground">
            Hiring for a senior frontend role, or need help with a migration or
            Core Web Vitals? Email is the fastest way to reach me.
          </p>
        </div>
        <SoundPill />
      </div>
      <ul className="flex flex-col">
        {contactLinks.map((link, index) => (
          <li key={link.label}>
            <ContactRow
              index={index}
              link={link}
              onClick={() => {
                play("click");
              }}
              onFocus={() => {
                note(index);
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  note(index);
                }
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};
