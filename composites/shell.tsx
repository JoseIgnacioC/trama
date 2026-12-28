import type { ReactNode } from "react";
import { Glyph } from "../elements/icons";
import type { Native } from "../elements/types";
import type { LinkComponent } from "./link";

/**
 * AppShell: on the phone, header, content and Dock; from 1024 px, the Sidebar
 * takes the Dock's place and the header stays on top.
 */
export function AppShell({
  sidebar,
  header,
  dock,
  children,
}: {
  sidebar: ReactNode;
  header?: ReactNode;
  dock: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tr-shell">
      {sidebar}
      <div data-part="column">
        {header && <header data-part="header">{header}</header>}
        <main>{children}</main>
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

/** DockAction: the whole bar is the button. */
export function DockAction({
  label,
  status,
  thread,
  ...props
}: Omit<Native<"button">, "children"> & {
  /** What it does: «Registrar». */
  label: string;
  /** A Figure and what it is. */
  status?: ReactNode;
  thread?: ReactNode;
}) {
  return (
    <button type="button" className="tr-dock-action" {...props}>
      {status && <span data-part="status">{status}</span>}
      {thread}
      <span data-part="plus">
        <Glyph name="plus" />
        <span className="tr-sr">{label}</span>
      </span>
    </button>
  );
}

/** Sidebar: the desktop navigation. */
export function Sidebar({
  brand,
  top,
  items,
  footer,
  link: Link = "a",
}: {
  brand: ReactNode;
  /** Under the brand: a space switcher. */
  top?: ReactNode;
  items: readonly NavItem[];
  footer?: ReactNode;
  link?: LinkComponent;
}) {
  return (
    <aside className="tr-sidebar">
      <div data-part="brand">{brand}</div>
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
      {footer && <div data-part="footer">{footer}</div>}
    </aside>
  );
}
