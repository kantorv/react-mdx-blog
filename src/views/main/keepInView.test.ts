import { describe, expect, it, vi } from "vitest";

import { keepInView } from "./keepInView";

const rect = (top: number, bottom: number) => ({ top, bottom }) as DOMRect;

describe("keepInView", () => {
  const setUp = (row: [number, number]) => {
    const box = document.createElement("div");
    box.style.overflowY = "auto";
    const inner = document.createElement("div");
    const element = document.createElement("a");
    inner.append(element);
    box.append(inner);
    document.body.append(box);
    box.scrollTop = 500;
    vi.spyOn(box, "getBoundingClientRect").mockReturnValue(rect(100, 700));
    vi.spyOn(element, "getBoundingClientRect").mockReturnValue(rect(...row));
    keepInView(element);
    box.remove();
    return box.scrollTop;
  };

  it("scrolls the box down to a row below it, up to one above it, and leaves one in view", () => {
    expect(setUp([900, 940])).toBe(500 + 240 + 48);
    expect(setUp([60, 100])).toBe(500 - 40 - 48);
    expect(setUp([300, 340])).toBe(500);
  });

  it("does nothing with no element, or none that scrolls around it", () => {
    expect(() => keepInView(null)).not.toThrow();
    expect(() => keepInView(document.createElement("a"))).not.toThrow();
  });
});
