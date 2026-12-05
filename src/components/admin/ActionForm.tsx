"use client";

import { useActionState } from "react";
import type { Action } from "@/lib/workflow";
import { Button } from "@/components/ui/Button";

type Result = { error?: string; ok?: string };

export function ActionForm({
  id, actions, action,
}: { id: string; actions: Action[]; action: (prev: Result | undefined, fd: FormData) => Promise<Result> }) {
  const [state, formAction, pending] = useActionState(action, undefined);

  if (actions.length === 0) return <p className="text-[14px] text-muted">Tidak ada tindakan lanjutan pada status ini.</p>;

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <div>
        <label htmlFor={`note-${id}`} className="field-label">Catatan <span className="font-normal text-muted">(wajib untuk tindakan bertanda *)</span></label>
        <textarea id={`note-${id}`} name="note" className="input !min-h-20" placeholder="Hasil inspeksi, kesepakatan, atau alasan" />
      </div>
      <div className="flex flex-col gap-2">
        {actions.map((a) => (
          <div key={a.id}>
            <Button type="submit" name="action" value={a.id} loading={pending} size="sm" className="w-full justify-start text-left"
              variant={a.tone === "danger" ? "danger" : a.tone === "primary" ? "primary" : "outline"}>
              {a.label}{a.requiresNote ? " *" : ""}
            </Button>
            {a.hint && <p className="field-hint">{a.hint}</p>}
          </div>
        ))}
      </div>
      <div role="status" aria-live="polite">
        {state?.error && <p className="field-error">{state.error}</p>}
        {state?.ok && <p className="text-[14px] font-semibold text-ok">{state.ok}</p>}
      </div>
    </form>
  );
}
