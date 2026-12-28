import type { ComponentProps, ElementType } from "react";

/**
 * Native props without `className` or `style`: the look is the system's. The
 * space around a component belongs to whoever places it.
 */
export type Native<T extends ElementType> = Omit<ComponentProps<T>, "className" | "style">;

export type Tone = "neutral" | "cool" | "warm";
