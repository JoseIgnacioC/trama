import type { ReactNode } from "react";
import { Button } from "../elements/button";
import { Glyph } from "../elements/icons";
import type { Native } from "../elements/types";
import type { LinkComponent } from "./link";

/**
 * AppShell: one centered column (header, then content) in every size. On the
 * phone the Dock goes under it; from 1024 px, the Sidebar takes its place. There
 * is no top bar: the header is the first thing of the column and scrolls with it.
 */
export function AppShell({
  sidebar,
  header,
  dock,
  children,
}: {
  sidebar: ReactNode;
  /** PageHeader and PeriodNavigator, when they are the same for every page. */
  header?: ReactNode;
  dock: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tr-shell">
      {sidebar}
      <div data-part="column">
        <main>
          <div data-part="content">
            {header}
            {children}
          </div>
        </main>
        <div data-part="dock">{dock}</div>
      </div>
    </div>
  );
}

export type NavItem = {
  href: string;
  label: string;
  icon: ReactNode;
  current?: boolean;
  children?: readonly Omit<NavItem, "icon" | "children">[];
};

/** Dock: the main action with the state it changes, over the tabs. In the thumb zone. */
export function Dock({ action, tabs, link: Link = "a" }: { action?: ReactNode; tabs: readonly NavItem[]; link?: LinkComponent }) {
  return (
    <div className="tr-dock">
      {action}
      <nav aria-label="Principal">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} aria-current={t.current ? "page" : undefined}>
            {t.icon}
            <span>{t.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

type ActionProps = Omit<Native<"button">, "children"> & {
  /** What it does: «Registrar». */
  label: string;
  /** A Figure and what it is. */
  status?: ReactNode;
  /** A Thread, and optionally its reading in a <span>. */
  thread?: ReactNode;
};

/** DockAction: the whole bar is the button. */
export function DockAction({ label, status, thread, ...props }: ActionProps) {
  return (
    <button type="button" className="tr-dock-action" {...props}>
      {status && <span data-part="status">{status}</span>}
      {thread && <span data-part="thread">{thread}</span>}
      <span data-part="plus">
        <Glyph name="plus" />
        <span className="tr-sr">{label}</span>
      </span>
    </button>
  );
}

/** SidebarAction: the DockAction of the desktop, at the foot of the Sidebar. Same content, same state. */
export function SidebarAction({ label, status, thread, ...props }: ActionProps) {
  return (
    <div className="tr-sidebar-action">
      {(status || thread) && (
        <div data-part="card">
          {status && <span data-part="status">{status}</span>}
          {thread && <span data-part="thread">{thread}</span>}
        </div>
      )}
      <Button type="button" block {...props}>
        <Glyph name="plus" />
        {label}
      </Button>
    </div>
  );
}

/** Sidebar: the desktop navigation. */
export function Sidebar({
  brand,
  mark,
  top,
  items,
  action,
  link: Link = "a",
}: {
  brand: ReactNode;
  /** The app's symbol, before its name. */
  mark?: ReactNode;
  /** Under the brand: a space switcher. */
  top?: ReactNode;
  items: readonly NavItem[];
  /** SidebarAction: always at the foot, always visible. */
  action?: ReactNode;
  link?: LinkComponent;
}) {
  return (
    <aside className="tr-sidebar">
      <div data-part="brand">
        {mark}
        <span>{brand}</span>
      </div>
      {top}
      <nav aria-label="Principal">
        {items.map((item) => (
          <div key={item.href}>
            <Link href={item.href} aria-current={item.current ? "page" : undefined}>
              {item.icon}
              <span>{item.label}</span>
            </Link>
            {item.children?.map((c) => (
              <Link key={c.href} href={c.href} data-child="" aria-current={c.current ? "page" : undefined}>
                <span>{c.label}</span>
              </Link>
            ))}
          </div>
        ))}
      </nav>
      {action}
    </aside>
  );
}
