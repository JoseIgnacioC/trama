"use client";

import { Popover } from "radix-ui";
import { useId, useRef, useState } from "react";
import { IconButton } from "../elements/button";
import { CheckIcon, ChevronDownIcon, CloseIcon } from "../icons";
import { Input } from "../elements/input";

export type ComboboxOption = {
  value: string;
  label: string;
  /** Heading it goes under; it is searched too. */
  group?: string;
  /** What the closed field shows; by default the label. */
  selectedLabel?: string;
};

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function filterOptions(options: readonly ComboboxOption[], query: string): ComboboxOption[] {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return options.filter((o) => {
    const text = plain(`${o.group ?? ""} ${o.label}`);
    return words.every((w) => text.includes(w));
  });
}

/** Combobox: picks one of many, typing to find it. With `name` it travels in the form. */
export function Combobox({
  options,
  value,
  onValueChange,
  label,
  id,
  name,
  placeholder = "Elegir",
  searchPlaceholder = "Buscar",
  emptyText = "Sin resultados.",
}: {
  options: readonly ComboboxOption[];
  value: string | null;
  onValueChange: (value: string | null) => void;
  /** Accessible name. */
  label: string;
  id?: string;
  name?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
}) {
  const listId = useId();
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const selected = options.find((o) => o.value === value);
  const found = filterOptions(options, query);

  function move(to: number) {
    const next = Math.max(0, Math.min(found.length - 1, to));
    setActive(next);
    list.current?.querySelectorAll('[role="option"]')[next]?.scrollIntoView({ block: "nearest" });
  }

  function pick(option: ComboboxOption | undefined) {
    if (!option) return;
    onValueChange(option.value === value ? null : option.value);
    setOpen(false);
  }

  return (
    <span className="tr-affix" data-end="">
      {name && <input type="hidden" name={name} value={value ?? ""} />}
      <Popover.Root
        open={open}
        modal
        onOpenChange={(next) => {
          setOpen(next);
          setQuery("");
          setActive(0);
        }}
      >
        <Popover.Trigger asChild>
          <button
            type="button"
            id={id}
            className="tr-input"
            data-trigger=""
            data-empty={selected ? undefined : ""}
            aria-label={`${label}: ${selected ? (selected.selectedLabel ?? selected.label) : placeholder}`}
          >
            {selected ? (selected.selectedLabel ?? selected.label) : placeholder}
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content className="tr-popover" data-match-trigger="" align="start" sideOffset={6} collisionPadding={12}>
            <div className="tr-popover-search">
              <Input
                role="combobox"
                aria-label={searchPlaceholder}
                aria-expanded
                aria-controls={listId}
                aria-activedescendant={found[active] ? `${listId}-${active}` : undefined}
                placeholder={searchPlaceholder}
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") move(active + 1);
                  else if (e.key === "ArrowUp") move(active - 1);
                  else if (e.key === "Enter") pick(found[active]);
                  else return;
                  e.preventDefault();
                }}
              />
            </div>
            <div ref={list} id={listId} role="listbox" aria-label={label} className="tr-options">
              {found.length === 0 && <p className="tr-note">{emptyText}</p>}
              {found.map((o, i) => (
                <div key={o.value} role="presentation">
                  {o.group && o.group !== found[i - 1]?.group && (
                    <div className="tr-options-group" role="presentation">
                      {o.group}
                    </div>
                  )}
                  <div
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={o.value === value}
                    data-active={i === active ? "" : undefined}
                    className="tr-menu-item"
                    onPointerMove={() => setActive(i)}
                    onClick={() => pick(o)}
                  >
                    <span>{o.label}</span>
                    {o.value === value && <CheckIcon aria-hidden />}
                  </div>
                </div>
              ))}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      <span data-part="end" data-passive={selected ? undefined : ""}>
        {selected ? (
          <IconButton label={`Quitar ${selected.label}`} onClick={() => onValueChange(null)}>
            <CloseIcon aria-hidden />
          </IconButton>
        ) : (
          <ChevronDownIcon aria-hidden />
        )}
      </span>
    </span>
  );
}
