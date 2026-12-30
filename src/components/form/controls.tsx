"use client";

import { cloneElement, isValidElement, useId } from "react";

// Small controlled form controls. Each one renders hidden/native inputs so the
// value is posted with the surrounding <form> and handled by a server action.

type Option = { value: string; label: string };

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  const autoId = useId();
  const labelId = `${autoId}-label`;
  const errorId = `${htmlFor ?? autoId}-error`;

  // A field with one input: point the input at its error so screen readers read it and the red border shows.
  // A field with button groups (no htmlFor): label the group instead.
  const control =
    htmlFor && isValidElement<{ "aria-invalid"?: boolean; "aria-describedby"?: string }>(children)
      ? cloneElement(children, {
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
        })
      : children;

  return (
    <div
      role={htmlFor ? undefined : "group"}
      aria-labelledby={htmlFor ? undefined : labelId}
      aria-describedby={!htmlFor && error ? errorId : undefined}
    >
      <div className="mb-2 flex items-baseline justify-between gap-3">
        {htmlFor ? (
          <label id={labelId} htmlFor={htmlFor} className="text-sm font-medium">
            {label}
          </label>
        ) : (
          <span id={labelId} className="text-sm font-medium">
            {label}
          </span>
        )}
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      {control}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

// shadcn Input look, for native <input>, <textarea> and <select> elements.
export const inputClass =
  "w-full min-w-0 rounded-lg border border-input bg-input/30 px-3 py-2 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50";

// One pill or segment. Selected uses the primary colour.
const choice =
  "inline-flex cursor-pointer items-center justify-center rounded-lg border text-sm font-medium transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 " +
  "border-input bg-input/30 text-foreground/85 hover:bg-secondary " +
  "aria-checked:border-transparent aria-checked:bg-primary aria-checked:text-primary-foreground aria-checked:hover:bg-primary/85 " +
  "aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/85";

// Pick exactly one option, shown as equal-width buttons.
export function Segmented({
  name,
  value,
  onChange,
  options,
  disabledValues = [],
}: {
  name: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly Option[];
  disabledValues?: string[];
}) {
  return (
    <div role="radiogroup" className="grid gap-2" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      <input type="hidden" name={name} value={value} />
      {options.map((o) => {
        const on = o.value === value;
        const disabled = disabledValues.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            disabled={disabled}
            onClick={() => onChange(o.value)}
            className={`${choice} h-9 px-3 pointer-coarse:h-11`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

// Pick any number of options, shown as pills.
export function Chips({
  name,
  value,
  onChange,
  options,
  max,
}: {
  name: string;
  value: string[];
  onChange: (v: string[]) => void;
  options: readonly Option[];
  max?: number;
}) {
  const toggle = (v: string) => {
    if (value.includes(v)) onChange(value.filter((x) => x !== v));
    else if (!max || value.length < max) onChange([...value, v]);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {value.map((v) => (
        <input key={v} type="hidden" name={name} value={v} />
      ))}
      {options.map((o) => {
        const on = value.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => toggle(o.value)}
            className={`${choice} h-8 rounded-full px-3.5 pointer-coarse:h-11`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Toggle({
  name,
  checked,
  onChange,
  title,
  description,
}: {
  name: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  title: string;
  description: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-6">
      <span>
        <span className="block text-[15px] font-medium">{title}</span>
        <span className="block text-xs text-muted-foreground">{description}</span>
      </span>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative h-6 w-11 shrink-0 rounded-full bg-input transition peer-checked:bg-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5"
      />
    </label>
  );
}

export function ErrorBanner({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
      {children}
    </p>
  );
}
