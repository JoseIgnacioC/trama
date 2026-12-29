/**
 * Icons Lucide has nothing close to. `createLucideIcon` gives them its grid
 * (24 × 24), stroke, round ends and props; here goes only the drawing. To add
 * one: keep it inside a 2 px margin, with strokes and no fills, and with about
 * as much detail as its neighbors in the catalog.
 */
import { createLucideIcon } from "lucide-react";

/** What comes in against what goes out: a step from one level to the other. */
export const BalanceIcon = createLucideIcon("balance", [["path", { d: "M2.5 16.5h9.5v-9h9.5", key: "step" }]]);

/** Protein for each calorie: Lucide's drumstick, with its flame at the corner. */
export const ProteinDensityIcon = createLucideIcon("protein-density", [
  ["path", { d: "M12.5 12a6.3 4.8 135 1 1 5-5 3.6 2.75 135 0 0-5 5", key: "meat" }],
  ["path", { d: "m6.8 9.7-2.1 2.1a2 2 0 1 0-1.3 3.7A2 2 0 1 0 7.1 14.1l2.1-2.1", key: "bone" }],
  ["path", { d: "M17.4 13.4q.4 1.8 1.7 2.9t1.4 2.5a3.1 3.1 0 0 1-6.2 0 2.2 2.2 0 0 1 .5-1.4 1.1 1.1 0 0 0 1.9-.5c0-.9-.5-1.2-.5-2q0-.9 1.2-1.5", key: "flame" }],
]);
