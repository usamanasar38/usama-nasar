import { createFileRoute } from "@tanstack/react-router";

import { usesMarkdown } from "@/features/portfolio/lib/markdown";
import { markdownResponse } from "@/lib/markdown-response";

export const Route = createFileRoute("/uses.md")({
  server: { handlers: { GET: () => markdownResponse(usesMarkdown()) } },
});
