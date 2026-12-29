"use client";

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

const inputBase =
  "w-full rounded-xl border bg-charcoal-950/60 px-4 py-3 text-warmwhite placeholder:text-warmwhite/30 " +
  "transition-colors duration-200 outline-none min-h-[48px]";

function state(error?: string, valid?: boolean) {
  if (error) return "border-darkred-300/70 focus:border-darkred-300";
  if (valid) return "border-ember/50 focus:border-ember";
  return "border-warmwhite/15 focus:border-ember/70";
}

interface BaseProps {
  label: string;
  error?: string;
  hint?: string;
  requiredMark?: boolean;
}

export function TextField({
  label,
  error,
  hint,
  requiredMark,
  ...rest
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[0.7rem] uppercase tracking-[0.18em] text-warmwhite/70">
        {label}
        {requiredMark && <span className="ml-1 text-ember" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${inputBase} ${state(error)}`}
        {...rest}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-faint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} role="alert" className="text-xs text-darkred-300">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextArea({
  label,
  error,
  hint,
  requiredMark,
  ...rest
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[0.7rem] uppercase tracking-[0.18em] text-warmwhite/70">
        {label}
        {requiredMark && <span className="ml-1 text-ember" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${inputBase} ${state(error)} min-h-[96px] resize-y`}
        {...rest}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-faint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} role="alert" className="text-xs text-darkred-300">
          {error}
        </p>
      )}
    </div>
  );
}

export function RadioCards<T extends string>({
  legend,
  name,
  value,
  onChange,
  options,
  error,
}: {
  legend: string;
  name: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string; description?: string; disabled?: boolean }[];
  error?: string;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 block text-[0.7rem] uppercase tracking-[0.18em] text-warmwhite/70">
        {legend}
      </legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((opt) => {
          const checked = value === opt.value;
          return (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all duration-200 ${
                opt.disabled
                  ? "cursor-not-allowed border-warmwhite/10 opacity-40"
                  : checked
                  ? "border-ember bg-ember/10"
                  : "border-warmwhite/15 hover:border-warmwhite/35"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                disabled={opt.disabled}
                onChange={() => onChange(opt.value)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#cf5a1e]"
              />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-warmwhite">{opt.label}</span>
                {opt.description && (
                  <span className="mt-0.5 block text-xs leading-relaxed text-faint">
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="text-xs text-darkred-300">
          {error}
        </p>
      )}
    </fieldset>
  );
}
