import { useState } from "react";
import {
  AmountInput, Badge, Button, Combobox, ConfirmDialog, Dock, DockAction, EmptyState, Field, FieldFrame, Figure, List,
  Chip, Hint, Input, Menu, ScrollRow, MeterRow, Notice, PageHeader, PeriodNavigator, Row, ChipGroup, SearchField, Section, SegmentedControl, SelectField, Sheet, Sidebar, SidebarAction,
  SkeletonList, StatGroup, Stepper, Surface, Thread,
} from "../index";
import { CheckIcon } from "../icons";
import { Spec } from "./spec";

const clp = (n: number) => `$${new Intl.NumberFormat("es-CL").format(n)}`;
const grams = (n: number) => `${n} g`;

/** Enough of a calculator to try the field: one operation. */
function evaluate(expression: string) {
  const m = /^\s*(\d+)\s*([-+*/])\s*(\d+)\s*$/.exec(expression);
  if (!m) return { ok: false as const, error: "No se entiende la cuenta" };
  const [a, b] = [Number(m[1]), Number(m[3])];
  return { ok: true as const, value: m[2] === "+" ? a + b : m[2] === "-" ? a - b : m[2] === "*" ? a * b : a / b };
}

const CATEGORIES = [
  { value: "1", label: "Alimentación", group: "Gastos diarios" },
  { value: "2", label: "Transporte", group: "Gastos diarios" },
  { value: "3", label: "Tenis", group: "Ocio" },
  { value: "4", label: "Gimnasio", group: "Ocio" },
];

export function Composites() {
  const [paid, setPaid] = useState("bank");
  const [period, setPeriod] = useState("month");
  const [category, setCategory] = useState<string | null>(null);
  const [month, setMonth] = useState(11);
  const [sheet, setSheet] = useState(false);
  const [draft, setDraft] = useState("");
  const icon = <CheckIcon aria-hidden />;

  return (
    <>
      <Spec name="Field, SelectField">
        <Field label="Peso" unit="kg" numeric defaultValue="78,4" help="En ayunas, si se puede." />
        <Field label="Meta diaria" unit="kcal" numeric defaultValue="900" error="Ingresa al menos 1.200 kcal." />
        <SelectField label="Cuenta"><option>Cuenta corriente</option><option>Efectivo</option></SelectField>
      </Spec>
      <Spec name="AmountInput, Combobox, SearchField">
        <FieldFrame label="Monto">{(c) => <AmountInput {...c} evaluate={evaluate} format={clp} defaultValue={12000} />}</FieldFrame>
        <FieldFrame label="Categoría">
          {(c) => <Combobox id={c.id} label="Categoría" options={CATEGORIES} value={category} onValueChange={setCategory} placeholder="Sin categoría" />}
        </FieldFrame>
        <SearchField label="Buscar alimento" />
      </Spec>
      <Spec name="SegmentedControl, ChipGroup, Stepper">
        <ChipGroup label="Pagado con" value={paid} onValueChange={setPaid} options={[{ value: "bank", label: "Cuenta corriente" }, { value: "cash", label: "Efectivo" }, { value: "card", label: "Tarjeta" }]} />
        <SegmentedControl label="Período" value={period} onValueChange={setPeriod} options={[{ value: "week", label: "Semana" }, { value: "month", label: "Mes" }, { value: "year", label: "Año" }]} />
        <Stepper label="Calorías" unit="kcal" step={50} defaultValue={350} />
      </Spec>
      <Spec name="MeterRow">
        <List>
          <MeterRow name="Supermercado" title="Supermercado" value={212400} target={320000} format={clp} note="66 %" />
          <MeterRow name="Salidas" title="Salidas" value={148900} target={120000} format={clp} note="124 %" />
          <MeterRow name="Proteína" title="Proteína" value={134} target={130} kind="goal" format={grams} />
        </List>
      </Spec>
      <Spec name="ScrollRow, native box and file">
        <ScrollRow current="Récords">
          <div style={{ display: "flex", gap: 8 }}>
            {["Entrenar", "Rutinas", "Ejercicios", "Récords", "Sesiones", "Historial", "Ajustes"].map((t) => <Chip key={t} selected={t === "Récords"}>{t}</Chip>)}
          </div>
        </ScrollRow>
        <label className="tr-option"><input type="checkbox" className="tr-box" defaultChecked /> Casilla nativa</label>
        <label className="tr-option"><input type="radio" className="tr-box" defaultChecked /> Opción nativa</label>
        <Input type="file" aria-label="Archivo" />
      </Spec>
      <Spec name="Hint">
        <Notice tone="warning" action={<Hint label="De dónde sale la diferencia"><dl><dt>Declarado</dt><dd>$120.000</dd><dt>Calculado</dt><dd>$100.000</dd></dl></Hint>}>
          <b>Cuenta Corriente</b> · Sin conciliar $20.000
        </Notice>
      </Spec>
      <Spec name="List, Row, Menu">
        <List>
          <Row title="Tarjeta principal" detail="Cierra el 20" end={<Badge tone="accent">Abierto</Badge>} href="#tarjeta" />
          <Row
            icon={icon}
            iconTone="warm"
            title="Feria del sábado"
            detail="26 dic, Efectivo"
            end={<Figure tone="warm">−$18.500</Figure>}
            actions={<Menu label="Más acciones de Feria del sábado" actions={[{ label: "Eliminar", destructive: true, onSelect: () => {} }, { label: "Editar", onSelect: () => {} }]} />}
          />
        </List>
      </Spec>
      <Spec name="PeriodNavigator, StatGroup">
        <PeriodNavigator
          label={new Date(2026, month, 1).toLocaleDateString("es-CL", { month: "long", year: "numeric" })}
          previous={{ label: "Mes anterior", onSelect: () => setMonth(month - 1) }}
          next={{ label: "Mes siguiente", onSelect: () => setMonth(month + 1) }}
        />
        <Surface><StatGroup stats={[{ label: "Ingresos", value: "$1.650.000" }, { label: "Gastos", value: "$842.300", detail: "51 % del ingreso" }]} /></Surface>
      </Spec>
      <Spec name="Sheet, ConfirmDialog">
        <Sheet
          open={sheet}
          onOpenChange={(open) => { setSheet(open); setDraft(""); }}
          title="Registrar"
          trigger={<Button variant="secondary">Abrir hoja</Button>}
          unsaved={draft !== "" && { title: "¿Cerrar sin guardar?", description: "Lo que ingresaste se pierde.", confirmLabel: "Cerrar sin guardar" }}
        >
          <Field label="Descripción" value={draft} onChange={(e) => setDraft(e.target.value)} />
        </Sheet>
        <ConfirmDialog trigger={<Button variant="danger">Eliminar movimiento</Button>} title="¿Eliminar «Feria del sábado»?" description="El saldo de Efectivo sube $18.500." confirmLabel="Eliminar movimiento" onConfirm={() => {}} />
      </Spec>
      <Spec name="Notice, EmptyState">
        <Notice>El gasto de hoy es una estimación.</Notice>
        <Notice tone="warning">Hay $12.400 sin conciliar.</Notice>
        <Notice tone="error">No se pudo guardar.</Notice>
        <EmptyState title="Aún no registras comidas hoy" description="Parte con la última o agrega una nueva." action={<Button>Registrar comida</Button>} />
      </Spec>
      <Spec name="PageHeader, Section, SkeletonList">
        <PageHeader title="Presupuesto" icon={icon} actions={<Button variant="secondary">Personal</Button>} />
        <PageHeader title="Proyección" detail="Diciembre 2026" backHref="#volver" />
        <Section title="Últimos movimientos" end={<Badge>6</Badge>}><SkeletonList rows={3} /></Section>
      </Spec>
      <Spec name="Sidebar">
        <Sidebar
          brand="trama"
          mark={icon}
          items={[{ href: "#hoy", label: "Hoy", icon, current: true }, { href: "#balance", label: "Balance", icon, children: [{ href: "#peso", label: "Peso" }] }]}
          action={<SidebarAction label="Registrar" status={<><Figure size="md">1.150</Figure><span>kcal hoy</span></>} thread={<><Thread kind="window" value={1150} from={1600} to={1840} label="1.150 kcal de 1.600 a 1.840" /><span>Faltan 450 kcal</span></>} />}
        />
      </Spec>
      <Spec name="Dock">
        <Dock
          action={<DockAction label="Registrar" status={<><Figure size="md">1.150</Figure><span>kcal hoy</span></>} thread={<Thread kind="window" value={1150} from={1600} to={1840} label="1.150 kcal de 1.600 a 1.840" />} />}
          tabs={[{ href: "#hoy", label: "Hoy", icon, current: true }, { href: "#balance", label: "Balance", icon }, { href: "#ajustes", label: "Ajustes", icon }]}
        />
      </Spec>
    </>
  );
}
