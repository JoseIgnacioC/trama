import type { ReactNode } from "react";
import { ChevronLeftIcon, InfoIcon, WarningIcon } from "../icons";
import { Skeleton } from "../elements/feedback";
import type { LinkComponent } from "./link";

/** PageHeader: how every screen starts. The icon is the one of its section in the navigation. */
export function PageHeader({
  title,
  icon,
  detail,
  actions,
  backHref,
  link: Link = "a",
}: {
  title: ReactNode;
  /** Main sections only, not detail screens. */
  icon?: ReactNode;
  detail?: ReactNode;
  actions?: ReactNode;
  backHref?: string;
  link?: LinkComponent;
}) {
  return (
    <header className="tr-page-header">
      {backHref && (
        <Link href={backHref} className="tr-button" data-icon="" data-variant="quiet" aria-label="Volver">
          <ChevronLeftIcon aria-hidden />
        </Link>
      )}
      <div>
        <h1>
          {icon}
          <span>{title}</span>
        </h1>
        {detail && <p>{detail}</p>}
      </div>
      {actions && <div data-part="actions">{actions}</div>}
    </header>
  );
}

/** Section: a titled block of a page, with its action or a count on the right. */
export function Section({ title, end, children }: { title: string; end?: ReactNode; children: ReactNode }) {
  return (
    <section className="tr-section" aria-label={title}>
      <div data-part="head">
        <h2>{title}</h2>
        {end}
      </div>
      {children}
    </section>
  );
}

export function TextLink({ href, link: Link = "a", children }: { href: string; link?: LinkComponent; children: ReactNode }) {
  return (
    <Link href={href} className="tr-link">
      {children}
    </Link>
  );
}

const NOTICE_ICON = { info: InfoIcon, warning: WarningIcon, error: WarningIcon };

export function Notice({ tone = "info", children, action }: { tone?: keyof typeof NOTICE_ICON; children: ReactNode; action?: ReactNode }) {
  const Icon = NOTICE_ICON[tone];
  return (
    <div className="tr-notice" data-tone={tone} role={tone === "error" ? "alert" : "status"}>
      <Icon aria-hidden />
      <div>{children}</div>
      {action}
    </div>
  );
}

/** EmptyState: what is missing and the button that solves it. */
export function EmptyState({ title, description, action }: { title: ReactNode; description?: ReactNode; action?: ReactNode }) {
  return (
    <div className="tr-empty">
      <p data-part="title">{title}</p>
      {description && <p>{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}

/** ErrorState: what a screen shows when it could not load. */
export function ErrorState({
  title = "No pudimos cargar esta pantalla",
  description = "Reintenta; si el problema persiste, recarga la aplicación.",
  code,
  actions,
}: {
  title?: string;
  description?: string;
  /** It matches the server log. */
  code?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="tr-error-state" role="alert">
      <WarningIcon aria-hidden />
      <h2>{title}</h2>
      <p>{description}</p>
      {code && (
        <p>
          Código de referencia: <code>{code}</code>
        </p>
      )}
      {actions && <div data-part="actions">{actions}</div>}
    </div>
  );
}

/** The shape of a list while it loads. */
export function SkeletonList({ rows = 5 }: { rows?: number }) {
  return (
    <div className="tr-list" aria-hidden>
      {Array.from({ length: rows }, (_, i) => (
        <div className="tr-row" key={i}>
          <span data-part="main">
            <Skeleton width={i % 2 ? "45%" : "60%"} />
          </span>
          <Skeleton width="4.5rem" />
        </div>
      ))}
    </div>
  );
}
