import { StrictMode, useEffect, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  Avatar, Badge, Button, Checkbox, Chip, Divider, Figure, IconButton, Input, Level, Progress, RadioGroup, Select, Skeleton,
  Spinner, StatusDot, Surface, Switch, Textarea, Thread,
} from "../index";
import { Composites } from "./composites";
import { CheckIcon, CloseIcon } from "../icons";
import { Icons } from "./icons";
import { Spec } from "./spec";
import { THEMES, type ThemeName } from "./themes";
import "../trama.css";
import "./catalog.css";

const Wrap = ({ children }: { children: ReactNode }) => <div className="wrap">{children}</div>;

function Catalog() {
  const [theme, setTheme] = useState<ThemeName>("Filum");
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState("Todas");

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = dark ? "dark" : "light";
    root.style.colorScheme = dark ? "dark" : "light";
    root.style.setProperty("--tr-font-figure", '"Space Grotesk", sans-serif');
    for (const [k, v] of Object.entries(THEMES[theme])) root.style.setProperty(k, v);
  }, [theme, dark]);

  return (
    <main>
      <h1>Trama</h1>
      <div className="bar">
        {(Object.keys(THEMES) as ThemeName[]).map((t) => (
          <Chip key={t} selected={t === theme} onClick={() => setTheme(t)}>{t}</Chip>
        ))}
        <Switch label="Modo oscuro" checked={dark} onCheckedChange={setDark} />
      </div>
      <div className="grid">
        <Spec name="Figure">
          <Figure size="xl">1.150</Figure>
          <Figure size="lg">$1.284.500</Figure>
          <Wrap>
            <Figure size="md" unit="kg">78,4</Figure>
            <Figure size="md" tone="cool">+$1.650.000</Figure>
          </Wrap>
        </Spec>
        <Spec name="Thread">
          <Thread kind="limit" value={66} target={100} label="Límite con margen: 66 de 100" />
          <Thread kind="limit" value={124} target={100} label="Límite excedido: 124 de 100" />
          <Thread kind="goal" value={104} target={100} label="Meta cumplida: 104 de 100" />
          <Thread kind="window" value={172} from={160} to={184} label="Dentro de la ventana de 160 a 184" />
        </Spec>
        <Spec name="Button">
          <Wrap>
            <Button>Guardar comida</Button>
            <Button variant="secondary">Cancelar</Button>
            <Button variant="quiet">Ver detalle</Button>
            <Button variant="danger">Eliminar</Button>
            <Button loading>Guardando</Button>
            <Button variant="secondary" disabled>Sin cambios</Button>
          </Wrap>
          <Button block asChild><a href="#enlace">Enlace a todo el ancho</a></Button>
        </Spec>
        <Spec name="IconButton">
          <Wrap>
            <IconButton label="Cerrar"><CloseIcon aria-hidden /></IconButton>
            <IconButton label="Confirmar" variant="primary"><CheckIcon aria-hidden /></IconButton>
          </Wrap>
        </Spec>
        <Spec name="Chip">
          <Wrap>
            {["Todas", "Efectivo", "Cuenta"].map((f) => (
              <Chip key={f} selected={f === filter} onClick={() => setFilter(f)}>{f}</Chip>
            ))}
            <Chip removable>Cena</Chip>
          </Wrap>
        </Spec>
        <Spec name="Badge">
          <Wrap>
            <Badge>INTA</Badge>
            <Badge tone="accent">Abierto</Badge>
            <Badge tone="cool" icon={<CheckIcon aria-hidden />}>Conciliado</Badge>
            <Badge tone="warm">Sobre la meta</Badge>
            <Badge tone="warning">Mes sin abrir</Badge>
            <Badge tone="error">Error</Badge>
          </Wrap>
        </Spec>
        <Spec name="Input, Select, Textarea">
          <Input aria-label="Alimento" placeholder="Buscar alimento" />
          <Input aria-label="Peso" numeric defaultValue="78,4" />
          <Input aria-label="Meta" aria-invalid defaultValue="900" />
          <Select aria-label="Cuenta"><option>Cuenta corriente</option><option>Efectivo</option></Select>
          <Textarea aria-label="Nota" placeholder="Nota del ajuste" />
        </Spec>
        <Spec name="Switch, Checkbox, RadioGroup">
          <Switch label="Módulo Hogar" defaultChecked />
          <Checkbox label="Repetir cada mes" defaultChecked />
          <RadioGroup label="División" defaultValue="half" options={[{ value: "half", label: "Mitad" }, { value: "fixed", label: "Monto fijo" }]} />
        </Spec>
        <Spec name="StatusDot">
          <Wrap>
            <StatusDot status="ok">Sincronizado</StatusDot>
            <StatusDot status="pending">Pendiente</StatusDot>
            <StatusDot status="offline">Sin conexión</StatusDot>
            <StatusDot status="error">Error</StatusDot>
          </Wrap>
        </Spec>
        <Spec name="Level">
          <Level steps={["Bajo", "Medio", "Alto"]} value="Bajo" tone="error" />
          <Level steps={["Bajo", "Medio", "Alto"]} value="Medio" />
          <Level steps={["Bajo", "Medio", "Alto"]} value="Alto" tone="cool" />
        </Spec>
        <Spec name="Surface, Avatar, Divider, Progress, Skeleton, Spinner">
          <Surface>
            <div className="stack">
              <Wrap><Avatar initials="FP" name="FinPlan" /><Avatar initials="Ja" name="Javi" color="#d08a1d" /><Avatar initials="N" name="Nico" color="#4b8fc9" size="sm" /><Spinner /></Wrap>
              <Divider />
              <Progress value={0.4} label="Importando" />
              <Skeleton width="70%" />
              <Skeleton width="40%" />
            </div>
          </Surface>
        </Spec>
        <Composites />
      </div>
      <Icons />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Catalog /></StrictMode>);
