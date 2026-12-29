"use client";

import { Popover } from "radix-ui";
import { useRef, useState } from "react";
import { Button, IconButton } from "../elements/button";
import { CalculatorIcon } from "../icons";
import { Input } from "../elements/input";
import type { Native } from "../elements/types";

export type Evaluation = { ok: true; value: number } | { ok: false; error: string };

/**
 * AmountInput: a number input with a calculator beside it. The form only ever
 * gets the result, written in the real input through its native setter plus an
 * `input` event, so controlled and uncontrolled forms both notice.
 */
export function AmountInput({
  evaluate,
  format,
  ...props
}: Native<"input"> & {
  /** The app's parser for «12000+3500». */
  evaluate: (expression: string) => Evaluation;
  format: (value: number) => string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [expression, setExpression] = useState("");
  const [failed, setFailed] = useState(false);
  const result = expression.trim() ? evaluate(expression) : null;

  function apply() {
    if (!result?.ok || !input.current) return setFailed(true);
    const whole = props.step === undefined || Number(props.step) >= 1;
    const value = whole ? Math.round(result.value) : result.value;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input.current, String(value));
    input.current.dispatchEvent(new Event("input", { bubbles: true }));
    setOpen(false);
  }

  return (
    <span className="tr-affix" data-end="">
      <Input ref={input} type="number" inputMode="numeric" numeric {...props} />
      <span data-part="end">
        <Popover.Root
          open={open}
          onOpenChange={(next) => {
            setExpression(next ? (input.current?.value ?? "") : "");
            setFailed(false);
            setOpen(next);
          }}
        >
          <Popover.Trigger asChild>
            <IconButton label="Calculadora" disabled={props.disabled}>
              <CalculatorIcon aria-hidden />
            </IconButton>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              className="tr-popover"
              data-padded=""
              align="end"
              sideOffset={6}
              collisionPadding={12}
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                input.current?.focus();
              }}
            >
              <Input
                aria-label="Cuenta a calcular"
                placeholder="12000+3500"
                numeric
                inputMode="text"
                value={expression}
                onChange={(e) => {
                  setExpression(e.target.value);
                  setFailed(false);
                }}
                onKeyDown={(e) => {
                  if (e.key !== "Enter") return;
                  e.preventDefault();
                  apply();
                }}
              />
              <p className="tr-note" data-error={failed && result && !result.ok ? "" : undefined} aria-live="polite">
                {result?.ok
                  ? `= ${format(Math.round(result.value))}`
                  : failed && result
                    ? result.error
                    : "Suma, resta, multiplica o divide."}
              </p>
              <Button type="button" block onClick={apply} disabled={!result?.ok}>
                Usar resultado
              </Button>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </span>
    </span>
  );
}
