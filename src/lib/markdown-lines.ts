/** "- one\n- two" → ["one", "two"]; other lines are kept as they are. */
export const markdownLines = (markdown: string | undefined) =>
  (markdown ?? "")
    .split("\n")
    .map((line) => line.replace(/^\s*[-*]\s+/u, "").trim())
    .filter((line) => line !== "");
