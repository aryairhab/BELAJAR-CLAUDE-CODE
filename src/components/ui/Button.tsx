import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";

interface Common { variant?: Variant; size?: "md" | "sm"; className?: string }

const cls = (v: Variant, s: "md" | "sm", extra = "") =>
  `btn btn-${v} ${s === "sm" ? "btn-sm" : ""} ${extra}`.trim();

export function LinkButton({
  variant = "primary", size = "md", className, ...props
}: Common & ComponentProps<typeof Link>) {
  return <Link {...props} className={cls(variant, size, className)} />;
}

export function Button({
  variant = "primary", size = "md", className, loading, children, ...props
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
