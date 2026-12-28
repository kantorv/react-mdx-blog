import { describe, expect, it } from "vitest";

import { articleSections } from "./articleText";

describe("an article's text by section", () => {
  it("is what a reader sees: words, code and a component's words — no markup, import, expression or diagram source", () => {
    const body = [
      'import photo from "./photo.png";',
      "",
      "The **first** words, with a [link](/blog/x) and `code`.",
      "",
      "## Images",
      "",
      '<ArticleImage src={photo} alt="A red door" width="60%" />',
      "",
      '<Callout type="tip" title="Mind the step">',
      "",
      "Inside *a* callout.",
      "",
      "</Callout>",
      "",
      "### In a table",
      "",
      "| Key | What |",
      "| --- | --- |",
      "| `alt` | words |",
      "",
      "```mermaid",
      "flowchart LR",
      "```",
      "",
      "```sh",
      "yarn dev",
      "```",
    ].join("\n");
    expect(articleSections(body)).toEqual([
      { text: "The first words, with a link and code." },
      { heading: "Images", level: 2, text: "A red door Mind the step Inside a callout." },
      { heading: "In a table", level: 3, text: "Key What alt words yarn dev" },
    ]);
  });

  it("has no first section where the body starts with a heading", () => {
    expect(articleSections("## One\n\nWords.")).toEqual([{ heading: "One", level: 2, text: "Words." }]);
  });
});
