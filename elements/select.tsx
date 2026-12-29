"use client";

import { useEffect, useRef } from "react";
import { ChevronDownIcon } from "../icons";
import type { Native } from "./types";

/** Select: the native one, so it keeps the phone's picker and works with FormData. */
export function Select({ children, ...props }: Omit<Native<"select">, "ref">) {
  const ref = useRef<HTMLSelectElement>(null);
  const { value } = props;

  // React resets the form after an action, and that would leave a controlled
  // select showing its first option instead of its value.
  useEffect(() => {
    const form = ref.current?.form;
    if (!form || value === undefined) return;
    const restore = () =>
      queueMicrotask(() => {
        if (ref.current) ref.current.value = String(value);
      });
    form.addEventListener("reset", restore);
    return () => form.removeEventListener("reset", restore);
  }, [value]);

  return (
    <span className="tr-select">
      <select ref={ref} className="tr-input" {...props}>
        {children}
      </select>
      <ChevronDownIcon aria-hidden />
    </span>
  );
}
