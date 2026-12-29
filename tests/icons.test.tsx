import { renderToStaticMarkup as html } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { Icon } from "../icons";
import * as all from "../icons";
import * as own from "../icons/own";

const drawings = (icons: object) =>
  Object.entries(icons as Record<string, Icon>).map(([name, Drawing]) => [name, html(<Drawing />)] as const);

describe("icons", () => {
  it.each(drawings(all))("%s follows Lucide's frame", (name, svg) => {
    expect(name).toMatch(/Icon$/);
    expect(svg).toMatch(/^<svg [^>]*viewBox="0 0 24 24" fill="none" stroke="currentColor"[^>]*stroke-linecap="round" stroke-linejoin="round"/);
    expect(svg).toContain('class="lucide');
    expect(svg).toContain('aria-hidden="true"');
  });

  it("a drawing has a single name", () => {
    const names = new Map<string, string[]>();
    for (const [name, svg] of drawings(all)) {
      const drawing = svg.replace(/^<svg[^>]*>/, "");
      names.set(drawing, [...(names.get(drawing) ?? []), name]);
    }
    expect([...names.values()].filter((n) => n.length > 1)).toEqual([]);
  });

  it.each(drawings(own))("%s, drawn here, has only strokes of the common weight", (_, svg) => {
    const inside = svg.replace(/^<svg[^>]*>/, "");
    expect(inside).not.toMatch(/fill=|stroke=|stroke-width=|transform=|style=/);
  });
});
