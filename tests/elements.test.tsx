import { renderToStaticMarkup as html } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button, Checkbox, Chip, Figure, IconButton, Input, Level, Select, Thread } from "../index";
import { threadGeometry } from "../elements/thread-geometry";

describe("threadGeometry", () => {
  it("keeps the target at the same place while the value fits", () => {
    const a = threadGeometry({ kind: "limit", value: 10, target: 100 });
    const b = threadGeometry({ kind: "limit", value: 100, target: 100 });
    expect(a.target).toBeCloseTo(b.target!);
    expect([a.state, b.state]).toEqual(["under", "under"]);
  });

  it("splits what goes over a limit, inside the width", () => {
    const g = threadGeometry({ kind: "limit", value: 300, target: 100 });
    expect(g.state).toBe("over");
    expect(g.value).toBeCloseTo(g.target!);
    expect(g.over!.start + g.over!.width).toBeLessThanOrEqual(100);
  });

  it("a goal is met from its target on, and never over", () => {
    expect(threadGeometry({ kind: "goal", value: 100, target: 100 }).state).toBe("met");
    expect(threadGeometry({ kind: "goal", value: 140, target: 100 })).toMatchObject({ state: "met", over: null });
  });

  it("a window is met only inside its bounds", () => {
    const at = (value: number) => threadGeometry({ kind: "window", value, from: 1600, to: 1840 }).state;
    expect([1599, 1600, 1840, 1841].map(at)).toEqual(["under", "met", "met", "over"]);
  });

  it("without a target or with a negative value the numbers stay finite", () => {
    for (const g of [
      threadGeometry({ kind: "limit", value: 0, target: 0 }),
      threadGeometry({ kind: "goal", value: -50, target: 100 }),
    ]) {
      expect(g.value).toBe(0);
      expect(g.state).toBe("under");
    }
    expect(threadGeometry({ kind: "limit", value: 20, target: 0 }).state).toBe("over");
  });
});

describe("elements", () => {
  it("the fields keep the native name and value that forms depend on", () => {
    expect(html(<Input name="amount" defaultValue="15500" numeric />)).toMatch(/name="amount".*value="15500"|value="15500".*name="amount"/);
    expect(html(<Select name="accountId"><option value="1">Efectivo</option></Select>)).toContain('name="accountId"');
  });

  it("a loading button is blocked and announced", () => {
    const out = html(<Button loading>Guardar</Button>);
    expect(out).toContain('disabled=""');
    expect(out).toContain('aria-busy="true"');
  });

  it("asChild dresses the app's link", () => {
    expect(html(<Button asChild><a href="#x">Ver</a></Button>)).toMatch(/^<a [^>]*class="tr-button"[^>]*>Ver<\/a>$/);
  });

  it("labels reach the controls", () => {
    expect(html(<IconButton label="Editar"><svg /></IconButton>)).toContain('aria-label="Editar"');
    const box = html(<Checkbox label="Repetir" />);
    expect(box.match(/ id="([^"]+)"/)![1]).toBe(box.match(/ for="([^"]+)"/)![1]);
    expect(html(<Thread kind="limit" value={1} target={2} label="1 de 2" />)).toContain('aria-label="1 de 2"');
  });

  it("chips say whether they are pressed; figures carry their unit", () => {
    expect(html(<Chip selected>Todas</Chip>)).toContain('aria-pressed="true"');
    expect(html(<Figure unit="kcal">720</Figure>)).toContain("kcal");
  });
});

describe("Level", () => {
  it("fills up to its step and says it in words", () => {
    const out = html(<Level steps={["Bajo", "Medio", "Alto"]} value="Medio" />);
    expect(out.match(/data-on/g)).toHaveLength(2);
    expect(out).toContain("Medio");
    expect(out.replace(/<!-- -->/g, "")).toContain("nivel 2 de 3");
  });
});
