import { renderToStaticMarkup as html } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AmountInput, Chip, ChipGroup, Combobox, Dock, DockAction, Field, MeterRow, PageHeader, PeriodNavigator, Row, SelectField, SidebarAction } from "../index";
import { filterOptions } from "../composites/combobox";
import { meterStatus } from "../composites/list";

const format = (n: number) => `$${n}`;

describe("meterStatus", () => {
  const text = (kind: "limit" | "goal", value: number, target: number) => meterStatus(kind, value, target, format);

  it("a limit warns only once it is passed", () => {
    expect(text("limit", 60, 100)).toEqual({ tone: "neutral", text: "Quedan $40" });
    expect(text("limit", 100, 100)).toEqual({ tone: "neutral", text: "Justo" });
    expect(text("limit", 130, 100)).toEqual({ tone: "warm", text: "Excedido $30" });
    expect(text("limit", 0, 0)).toEqual({ tone: "neutral", text: "Sin plan" });
    expect(text("limit", 5, 0)).toEqual({ tone: "warm", text: "Excedido $5" });
  });

  it("a goal celebrates once it is reached, and not without a target", () => {
    expect(text("goal", 60, 100)).toEqual({ tone: "neutral", text: "Faltan $40" });
    expect(text("goal", 100, 100)).toEqual({ tone: "cool", text: "Meta cumplida" });
    expect(text("goal", 130, 100)).toEqual({ tone: "cool", text: "Superada +$30" });
    expect(text("goal", 0, 0)).toEqual({ tone: "neutral", text: "Sin meta" });
  });
});

describe("PeriodNavigator", () => {
  const step = (label: string, href?: string, disabled?: boolean) => ({ label, href, disabled });

  it("moves with links, and a label that opens nothing is not a button", () => {
    const out = html(<PeriodNavigator label="Diciembre" previous={step("Mes anterior", "/?m=11")} next={step("Mes siguiente", undefined, true)} />);
    expect(out).toContain('<a href="/?m=11"');
    expect(out).toContain('<span data-part="current">');
    expect(out.match(/<button/g)).toHaveLength(1);
    expect(out).toContain("disabled");
  });
});

describe("filterOptions", () => {
  const options = [
    { value: "1", label: "Alimentación", group: "Gastos diarios" },
    { value: "2", label: "Tenis", group: "Ocio" },
  ];
  const found = (q: string) => filterOptions(options, q).map((o) => o.value);

  it("finds by label or group, without accents, in any order", () => {
    expect(found("alimentacion")).toEqual(["1"]);
    expect(found("ocio")).toEqual(["2"]);
    expect(found("ALIM diarios")).toEqual(["1"]);
    expect(found("  ")).toEqual(["1", "2"]);
    expect(found("auto")).toEqual([]);
  });
});

describe("composites", () => {
  it("a field ties its label and its error to the control", () => {
    const out = html(<Field label="Monto" name="amount" id="a" error="Revisa el monto" />);
    expect(out).toContain('for="a"');
    expect(out).toContain('name="amount"');
    expect(out).toContain('aria-describedby="a-note"');
    expect(out).toMatch(/id="a-note"[^>]*>Revisa el monto/);
    expect(html(<SelectField label="Cuenta" id="s" name="accountId" />)).toMatch(/<select[^>]*name="accountId"[^>]*id="s"|<select[^>]*id="s"[^>]*name="accountId"/);
  });

  it("the amount and the category travel in the form under their name", () => {
    const amount = html(<AmountInput name="amount" min={1} step={1} required defaultValue={500} evaluate={() => ({ ok: true, value: 1 })} format={format} />);
    for (const attr of ['type="number"', 'name="amount"', 'min="1"', 'step="1"', "required", 'value="500"']) expect(amount).toContain(attr);
    const category = html(<Combobox label="Categoría" name="categoryId" options={[{ value: "7", label: "Tenis" }]} value="7" onValueChange={() => {}} />);
    expect(category).toMatch(/type="hidden"[^>]*name="categoryId"[^>]*value="7"/);
  });

  it("a row is a link, a button or plain, by what it is given", () => {
    expect(html(<Row title="x" href="/x" />)).toMatch(/^<a href="\/x"/);
    expect(html(<Row title="x" onClick={() => {}} />)).toMatch(/^<button type="button"/);
    expect(html(<Row title="x" />)).toMatch(/^<div/);
  });

  it("a row's icon gets a disc only when it has a tone", () => {
    expect(html(<Row title="x" icon="i" iconTone="warm" />)).toContain('data-part="icon" data-tone="warm"');
    expect(html(<Row title="x" icon="i" />)).not.toContain("data-tone");
  });

  it("links go through the app's router component", () => {
    const Link = ({ href, ...p }: { href: string }) => <a data-app-link="" href={href} {...p} />;
    expect(html(<Dock link={Link} tabs={[{ href: "/", label: "Hoy", icon: null, current: true }]} />)).toMatch(/data-app-link=""[^>]*aria-current="page"/);
  });

  it("the action says the same in the dock and in the sidebar", () => {
    const props = { label: "Registrar", status: "$927.600", thread: "78%" };
    for (const out of [html(<DockAction {...props} />), html(<SidebarAction {...props} />)]) {
      expect(out).toContain('data-part="status">$927.600<');
      expect(out).toContain('data-part="thread">78%<');
      expect(out).toMatch(/<button[^>]*type="button"[^]*Registrar/);
    }
  });

  it("a page has one title, and its icon is decoration", () => {
    const out = html(<PageHeader title="Movimientos" icon={<svg aria-hidden />} />);
    expect(out.match(/<h1/g)).toHaveLength(1);
    expect(out).toContain("<span>Movimientos</span></h1>");
  });

  it("a chip that is a link marks the current one", () => {
    const out = html(<Chip asChild selected><a href="#visa">Visa</a></Chip>);
    expect(out).toMatch(/^<a [^>]*href="#visa"/);
    expect(out).toContain('class="tr-chip"');
    expect(out).toContain('aria-current="true"');
  });

  it("a chip group keeps its name when the label is hidden", () => {
    const out = html(<ChipGroup label="Cuenta" hideLabel value="a" onValueChange={() => {}} options={[{ value: "a", label: "Todas" }]} />);
    expect(out).toContain('aria-label="Cuenta"');
    expect(out).toContain('aria-pressed="true"');
  });

  it("a meter says its reading in words", () => {
    const out = html(<MeterRow name="Tenis" title="Tenis" value={130} target={100} format={format} />);
    expect(out).toContain('aria-label="Tenis: $130 de $100"');
    expect(out).toContain("Excedido $30");
  });

  it("has nothing to measure without a plan or a value", () => {
    const row = (value: number, target: number) => html(<MeterRow name="Tenis" title="Tenis" value={value} target={target} format={format} />);
    expect(row(0, 0)).not.toContain("tr-thread");
    expect(row(0, 0)).toContain("Sin plan");
    expect(row(0, 100)).toContain("tr-thread");
    expect(row(5, 0)).toContain("tr-thread");
  });
});
