import {
  Anchor,
  Figure,
  Image,
  Paragraph,
  Table,
} from "@/components/blog/mdx-components";

/** Element overrides for post bodies rendered with MDXContent. */
export const mdxComponents = {
  a: Anchor,
  figure: Figure,
  img: Image,
  p: Paragraph,
  table: Table,
};
