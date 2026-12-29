import type { Icon } from "../icons";
import * as all from "../icons";
import * as own from "../icons/own";
import { Spec } from "./spec";

const Grid = ({ icons }: { icons: object }) => (
  <ul className="icons">
    {Object.entries(icons as Record<string, Icon>).map(([name, Drawing]) => (
      <li key={name}>
        <Drawing aria-hidden />
        {name.replace(/Icon$/, "")}
      </li>
    ))}
  </ul>
);

export function Icons() {
  return (
    <>
      <h1>Iconos</h1>
      <div className="grid">
        <Spec name="Propios"><Grid icons={own} /></Spec>
      </div>
      <Grid icons={all} />
    </>
  );
}
