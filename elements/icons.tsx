/** The three glyphs the elements need; apps pass their own icons as children. */
const PATHS = { check: "M20 6 9 17l-5-5", x: "M18 6 6 18M6 6l12 12", chevronDown: "m6 9 6 6 6-6" } as const;

export function Glyph({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
