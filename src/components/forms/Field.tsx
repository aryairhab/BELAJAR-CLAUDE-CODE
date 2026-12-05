import { useId, type ReactNode } from "react";

interface FieldProps {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (a: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined; "aria-required": boolean }) => ReactNode;
}

export function Field({ label, required, hint, error, children }: FieldProps) {
  const id = useId();
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div data-field-error={error ? "true" : undefined}>
      <label htmlFor={id} className="field-label">
        {label} {required ? <span className="text-danger" aria-hidden="true">*</span> : <span className="font-normal text-muted">(opsional)</span>}
        {required && <span className="sr-only"> wajib diisi</span>}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy, "aria-required": !!required })}
      {hint && !error && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="field-error">{error}</p>}
    </div>
  );
}

/** Move focus to the first invalid field after a failed submit. */
export function focusFirstError(root: HTMLElement | null) {
  const el = root?.querySelector<HTMLElement>('[data-field-error="true"] input, [data-field-error="true"] select, [data-field-error="true"] textarea, [data-field-error="true"] button');
  el?.focus();
}
