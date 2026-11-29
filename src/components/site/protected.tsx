import { useId } from "react";
import type { ComponentProps, ReactNode } from "react";

import { decodeB64 } from "@/features/portfolio/lib/format";
import { useIsClient } from "@/hooks/use-is-client";

type Scheme = "mailto" | "tel";

// WARNING: serialised with .toString() into an inline script; use only arguments and globals.
const reveal = (
  id: string,
  scheme: string | null,
  value: string,
  text: string | null
) => {
  const element = document.querySelector(`#${CSS.escape(id)}`);

  if (element === null) {
    return;
  }

  if (scheme !== null) {
    element.setAttribute("href", `${scheme}:${atob(value)}`);
  }

  if (text !== null) {
    element.textContent = atob(text);
  }
};

interface RevealScriptProps {
  id: string;
  scheme: Scheme | null;
  value: string;
  text: string | null;
}

const RevealScript = ({ id, scheme, value, text }: RevealScriptProps) => {
  const isClient = useIsClient();

  const args = [id, scheme, value, text]
    .map((arg) => JSON.stringify(arg))
    .join(",");

  return (
    <script
      // oxlint-disable-next-line react/no-danger -- inline script that reveals the encoded value before paint
      dangerouslySetInnerHTML={{ __html: `(${reveal.toString()})(${args})` }}
      suppressHydrationWarning
      type={isClient ? "text/plain" : "text/javascript"}
    />
  );
};

type ProtectedLinkProps = Omit<
  ComponentProps<"a">,
  "children" | "href" | "id"
> & {
  /** Base64 of the address or number the link opens. */
  value: string;
  scheme: Scheme;
  /** Base64 of the visible text when it differs from `value` (a formatted phone number). */
  text?: string;
  /** Visible label; when set, only the href is protected. */
  children?: ReactNode;
};

/**
 * Spam-protected `mailto:` / `tel:` link. The server HTML holds only base64; the
 * address is written in before paint and rendered by React after hydration.
 */
export const ProtectedLink = ({
  value,
  scheme,
  text,
  children,
  ...props
}: ProtectedLinkProps) => {
  const id = useId();
  const isClient = useIsClient();
  const labelled = children !== undefined;
  const shownB64 = text ?? value;

  let content: ReactNode = "";

  if (labelled) {
    content = children;
  } else if (isClient) {
    content = decodeB64(shownB64);
  }

  return (
    <>
      <a
        {...props}
        href={isClient ? `${scheme}:${decodeB64(value)}` : undefined}
        id={id}
        suppressHydrationWarning
      >
        {content}
      </a>
      <RevealScript
        id={id}
        scheme={scheme}
        text={labelled ? null : shownB64}
        value={value}
      />
    </>
  );
};

/** Spam-protected text (an email shown as a hint inside a labelled link). */
export const ProtectedText = ({
  value,
  className,
}: {
  value: string;
  className?: string;
}) => {
  const id = useId();
  const isClient = useIsClient();

  return (
    <>
      <span className={className} id={id} suppressHydrationWarning>
        {isClient ? decodeB64(value) : ""}
      </span>
      <RevealScript id={id} scheme={null} text={value} value={value} />
    </>
  );
};
