import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Children, isValidElement, useRef } from "react";
import type { ComponentProps, ReactNode } from "react";

import { ImageZoom } from "@/components/kibo-ui/image-zoom";
import { EXTERNAL } from "@/components/site/external";
import { NewTabNote } from "@/components/site/external-note";
import { IconSwap } from "@/components/site/icon-swap";
import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { useCopy } from "@/hooks/use-copy";

const CopyCodeButton = () => {
  const ref = useRef<HTMLButtonElement>(null);
  const { copied, copy: copyText } = useCopy();

  const copy = () => {
    const code = ref.current
      ?.closest("[data-slot=code-block]")
      ?.querySelector("pre");

    if (code !== null && code !== undefined) {
      copyText(code.textContent).catch(() => false);
    }
  };

  return (
    <>
      <Button
        aria-label={copied ? "Copied" : "Copy code"}
        onClick={copy}
        ref={ref}
        size="icon-xs"
        variant="ghost"
      >
        <IconSwap swapKey={copied ? "check" : "copy"}>
          {copied ? (
            <CheckIcon aria-hidden className="text-brand" />
          ) : (
            <CopyIcon aria-hidden />
          )}
        </IconSwap>
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Code copied" : ""}
      </span>
    </>
  );
};

interface FigurePartProps {
  children?: ReactNode;
  "data-language"?: string;
  "data-rehype-pretty-code-title"?: string;
}

/** Code figure from rehype-pretty-code, wrapped in the CodeBlock shell with a title and copy button. */
export const Figure = ({ children, ...props }: ComponentProps<"figure">) => {
  if (!("data-rehype-pretty-code-figure" in props)) {
    return <figure {...props}>{children}</figure>;
  }

  // oxlint-disable-next-line react/no-react-children -- MDX hands the figure's caption and <pre> over as children
  const parts = Children.toArray(children).filter((part) =>
    isValidElement<FigurePartProps>(part)
  );

  const caption = parts.find(
    (part) => "data-rehype-pretty-code-title" in part.props
  );

  const pre = parts.find((part) => part.type === "pre");
  const language = pre?.props["data-language"];

  return (
    <CodeBlock size="sm">
      <CodeBlockHeader variant="bar">
        <CodeBlockTitle>
          {caption?.props.children ?? language ?? "code"}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CopyCodeButton />
        </CodeBlockActions>
      </CodeBlockHeader>
      {pre}
    </CodeBlock>
  );
};

/** Internal links go through the router; external ones open in a new tab. */
export const Anchor = ({
  href = "",
  children,
  ...props
}: ComponentProps<"a">) => {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} {...props} {...EXTERNAL}>
      {children}
      <NewTabNote />
    </a>
  );
};

/** Lazy, zoomable post image. */
export const Image = ({
  alt = "",
  width,
  height,
  ...props
}: ComponentProps<"img">) => (
  <ImageZoom>
    <img
      alt={alt}
      className="rounded-xl border"
      decoding="async"
      height={height}
      loading="lazy"
      width={width}
      {...props}
    />
  </ImageZoom>
);

/** Table in a horizontally scrolling wrapper. */
export const Table = (props: ComponentProps<"table">) => (
  <div className="table-wrap">
    <table {...props} />
  </div>
);

/** Paragraph that drops the <p> around a lone image, since ImageZoom renders block elements. */
export const Paragraph = ({ children, ...props }: ComponentProps<"p">) => {
  if (isValidElement(children) && children.type === Image) {
    return <div className="flex flex-col">{children}</div>;
  }

  return <p {...props}>{children}</p>;
};
