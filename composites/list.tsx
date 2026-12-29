import type { ReactNode } from "react";
import { Figure } from "../elements/figure";
import { ChevronRightIcon } from "../icons";
import { Thread } from "../elements/thread";
import type { Tone } from "../elements/types";
import type { LinkComponent } from "./link";

/** List: rows in one card, with dividers. */
export function List({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="tr-list" role={label ? "group" : undefined} aria-label={label}>
      {children}
    </div>
  );
}

/** Row: one line of a list. With `href` or `onClick` the whole row is the target. */
export function Row({
  title,
  detail,
  tags,
  icon,
  iconTone,
  end,
  actions,
  href,
  link: Link = "a",
  onClick,
}: {
  title: ReactNode;
  detail?: ReactNode;
  /** Badges, on a line of their own. */
  tags?: ReactNode;
  icon?: ReactNode;
  /** Puts the icon on a disc of that tone, when it tells the kind of row (money in, out, moved). */
  iconTone?: Tone;
  /** A Figure, a Badge or the current value. */
  end?: ReactNode;
  /** A Menu or IconButton; only in rows that are not a target themselves. */
  actions?: ReactNode;
  href?: string;
  link?: LinkComponent;
  onClick?: () => void;
}) {
  const body = (
    <>
      {icon && <span data-part="icon" data-tone={iconTone}>{icon}</span>}
      <span data-part="main">
        <span data-part="title">{title}</span>
        {detail && <span data-part="detail">{detail}</span>}
        {tags && <span data-part="tags">{tags}</span>}
      </span>
      {end && <span data-part="end">{end}</span>}
      {(href || onClick) && <ChevronRightIcon aria-hidden />}
      {actions}
    </>
  );
  if (href) return <Link href={href} className="tr-row" data-target="">{body}</Link>;
  if (onClick) return <button type="button" onClick={onClick} className="tr-row" data-target="">{body}</button>;
  return <div className="tr-row">{body}</div>;
}

export type MeterKind = "limit" | "goal";

export function meterStatus(kind: MeterKind, value: number, target: number, format: (n: number) => string) {
  const left = target - value;
  if (kind === "goal") {
    if (left > 0) return { tone: "neutral", text: `Faltan ${format(left)}` } as const;
    if (target <= 0) return { tone: "neutral", text: "Sin meta" } as const;
    return { tone: "cool", text: left === 0 ? "Meta cumplida" : `Superada +${format(-left)}` } as const;
  }
  if (value <= 0 && target <= 0) return { tone: "neutral", text: "Sin plan" } as const;
  if (left < 0) return { tone: "warm", text: `Excedido ${format(-left)}` } as const;
  return { tone: "neutral", text: left === 0 && target > 0 ? "Justo" : `Quedan ${format(left)}` } as const;
}

/** MeterRow: a value against its target, with the reading in words. */
export function MeterRow({
  title,
  name,
  detail,
  value,
  target,
  kind = "limit",
  format,
  note,
  lead,
  actions,
  indent,
}: {
  title: ReactNode;
  /** The title in plain text, for the reading of the thread. */
  name: string;
  /** Under the thread, before the status: its type, how it was worked out. */
  detail?: ReactNode;
  value: number;
  target: number;
  kind?: MeterKind;
  format: (value: number) => string;
  /** After the status: «66 %». */
  note?: ReactNode;
  /** Before the title: the button that opens its sub-rows. */
  lead?: ReactNode;
  actions?: ReactNode;
  /** A sub-row. */
  indent?: boolean;
}) {
  const status = meterStatus(kind, value, target, format);
  return (
    <div className="tr-meter" data-indent={indent || undefined}>
      {lead}
      <div data-part="body">
        <div data-part="head">
          <span data-part="title">{title}</span>
          <span data-part="value">
            <Figure>{format(value)}</Figure> <Figure>/ {format(target)}</Figure>
          </span>
        </div>
        {/* With nothing planned and nothing done there is nothing to measure */}
        {(value !== 0 || target !== 0) && (
          <Thread kind={kind} value={value} target={target} label={`${name}: ${format(value)} de ${format(target)}`} />
        )}
        <div data-part="status" data-tone={status.tone}>
          <span>
            {detail && <>{detail} · </>}
            <span data-part="reading">{status.text}</span>
          </span>
          {note && <span>{note}</span>}
        </div>
      </div>
      {actions}
    </div>
  );
}

/** StatGroup: 2 to 4 figures side by side. */
export function StatGroup({
  stats,
}: {
  stats: readonly { label: string; value: ReactNode; detail?: ReactNode; tone?: "neutral" | "cool" | "warm" }[];
}) {
  return (
    <dl className="tr-stats" data-many={stats.length > 2 || undefined}>
      {stats.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>
            <Figure size="md" tone={s.tone}>
              {s.value}
            </Figure>
            {s.detail && <span>{s.detail}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
