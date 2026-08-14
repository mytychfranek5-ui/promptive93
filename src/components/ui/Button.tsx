"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "gradient";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "secondary",
      size = "md",
      loading = false,
      icon,
      iconRight,
      className,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-semibold rounded-md cursor-pointer select-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--p-accent)] focus-visible:outline-offset-2 disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap border";

    // Minimal editorial: yellow primary, white/black-outline secondary,
    // ghost = borderless. "gradient" is aliased to primary for legacy calls.
    const variants = {
      primary:
        "bg-[var(--p-accent)] text-[var(--p-accent-fg)] border-[var(--p-accent)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-hover)] active:bg-[var(--p-accent-active)]",
      gradient:
        "bg-[var(--p-accent)] text-[var(--p-accent-fg)] border-[var(--p-accent)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-hover)] active:bg-[var(--p-accent-active)]",
      secondary:
        "bg-[var(--p-surface)] text-[var(--p-text)] border-[var(--p-border)] hover:bg-[var(--p-bg-subtle)] hover:border-[var(--p-border-strong)]",
      ghost:
        "bg-transparent border-transparent text-[var(--p-text-muted)] hover:bg-[var(--p-bg-muted)] hover:text-[var(--p-text)]",
      danger:
        "bg-[var(--p-surface)] text-[var(--p-danger)] border-[var(--p-danger)] hover:bg-[color:rgb(254,242,242)]",
    };

    const sizes = {
      sm: "h-8 px-3 text-[12.5px] gap-1.5",
      md: "h-9 px-4 text-[13px]",
      lg: "h-11 px-5 text-[14px]",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-3.5 w-3.5 opacity-70"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : icon ? (
          <span className="opacity-75 flex-shrink-0">{icon}</span>
        ) : null}
        {children}
        {iconRight && !loading && <span className="opacity-60 flex-shrink-0">{iconRight}</span>}
      </button>
    );
  },
);
Button.displayName = "Button";
