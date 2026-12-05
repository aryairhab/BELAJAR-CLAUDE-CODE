import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "./Icons";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";

interface Common { variant?: Variant | "light"; size?: "md" | "sm"; className?: string; arrow?: boolean }

const cls = (v: string, s: "md" | "sm", extra = "") =>
  `btn btn-${v} ${s === "sm" ? "btn-sm" : ""} ${extra}`.trim();

export function LinkButton({
  variant = "primary", size = "md", className, arrow, children, ...props
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link {...props} className={cls(variant, size, className)}>
      {children}
      {arrow && <span className="btn-arrow"><ArrowRight width={16} height={16} /></span>}
    </Link>
  );
}

export function Button({
  variant = "primary", size = "md", className, loading, children, arrow: _arrow, ...props
}: Common & ComponentProps<"button"> & { loading?: boolean }) {
  return (
    <button
      {...props}
      disabled={props.disabled || loading}
      data-loading={loading ? "true" : undefined}
      className={cls(variant, size, className)}
    >
      {loading && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
