"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * ScrollRow: tabs or chips on one line that slides sideways when they do not
 * fit. The edge with more behind it fades, and the current one starts in view.
 */
export function ScrollRow({
  children,
  current,
}: {
  children: ReactNode;
  /** What is open (its value or address): when it changes, it comes into view. */
  current?: string;
}) {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const mark = () => {
      const left = el.scrollWidth - el.clientWidth - el.scrollLeft;
      el.dataset.more = [el.scrollLeft > 1 && "start", left > 1 && "end"].filter(Boolean).join(" ");
    };
    mark();
    el.addEventListener("scroll", mark, { passive: true });
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(mark);
    observer?.observe(el);
    if (el.firstElementChild) observer?.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", mark);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = row.current;
    const item = el?.querySelector<HTMLElement>('[aria-current="page"], [data-state="active"], [data-selected]');
    if (!el || !item) return;
    // Only sideways: scrollIntoView would also move the page
    const a = el.getBoundingClientRect();
    const b = item.getBoundingClientRect();
    if (b.left < a.left || b.right > a.right) el.scrollLeft += b.left - a.left - (a.width - b.width) / 2;
  }, [current]);

  return (
    <div className="tr-scroll-row" ref={row}>
      {children}
    </div>
  );
}
