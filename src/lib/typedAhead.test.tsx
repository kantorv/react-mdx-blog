import { useState } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import { typedAhead } from "./typedAhead";

/* A static page's search field, replaced by the app's (`src/main.tsx`). */

const Field = () => {
  const [value, setValue] = useState("");
  return (
    <>
      <input type="search" data-testid="words" value={value} onChange={(event) => setValue(event.target.value)} />
      <output>{value}</output>
    </>
  );
};

const replace = async (type: (field: HTMLInputElement) => void) => {
  const container = document.createElement("div");
  container.innerHTML = '<input type="search" data-testid="words" value="">';
  document.body.append(container);
  type(container.querySelector("input")!);
  const carry = typedAhead(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<Field />);
  });
  await act(async () => {
    carry();
  });
  return { field: container.querySelector("input")!, shown: container.querySelector("output")!.textContent, unmount: () => act(() => root.unmount()) };
};

describe("words typed before the app", () => {
  afterEach(() => document.body.replaceChildren());

  it("are in the app's field, known to the app, with the focus", async () => {
    const { field, shown, unmount } = await replace((input) => {
      input.focus();
      input.value = "images";
    });
    expect(field).toHaveValue("images");
    expect(shown).toBe("images");
    expect(field).toHaveFocus();
    unmount();
  });

  it("leave a field nobody came to alone", async () => {
    const { field, unmount } = await replace(() => {});
    expect(field).toHaveValue("");
    expect(field).not.toHaveFocus();
    unmount();
  });
});
