"use client";

import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2.5 font-medium tracking-[0.14em] uppercase select-none " +
  "transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-editorial " +
  "rounded-full min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-3";

const variants: Record<Variant, string> = {
  primary:
    "bg-ember text-warmwhite hover:bg-ember-400 active:bg-ember-600 " +
    "shadow-[0_10px_30px_-12px_rgba(207,90,30,0.75)] hover:shadow-[0_16px_40px_-14px_rgba(207,90,30,0.9)] " +
    "hover:-translate-y-0.5 disabled:bg-charcoal-700",
  secondary:
    "border border-warmwhite/25 text-warmwhite hover:border-ember hover:text-ember " +
    "hover:-translate-y-0.5 bg-transparent",
  ghost:
    "text-warmwhite/80 hover:text-ember border border-transparent hover:bg-warmwhite/5",
  dark: "bg-charcoal-950 text-warmwhite border border-warmwhite/12 hover:border-ember/60 hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  sm: "text-[0.68rem] px-4 py-2.5",
  md: "text-[0.72rem] px-6 py-3",
  lg: "text-[0.78rem] px-8 py-4 min-h-[54px]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
};

function content(children: ReactNode, loading?: boolean) {
  return (
    <>
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent opacity-80"
        />
      )}
      <span className={loading ? "opacity-70" : undefined}>{children}</span>
    </>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonAsButton>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      children,
      className = "",
      disabled,
      ...rest
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={`${base} ${variants[variant]} ${sizes[size]} ${
          fullWidth ? "w-full" : ""
        } ${className}`}
        {...rest}
      >
        {content(children, loading)}
      </button>
    );
  }
);

export function LinkButton({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  children,
  className = "",
  href,
  external = false,
  download,
  ariaLabel,
}: ButtonAsLink & { external?: boolean }) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  if (external) {
    return (
      <a
        href={href}
        className={cls}
        target="_blank"
        rel="noopener noreferrer"
        download={download}
        aria-label={ariaLabel}
      >
        {content(children, loading)}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {content(children, loading)}
    </Link>
  );
}
