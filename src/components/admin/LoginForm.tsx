"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="code" className="field-label">Kode akses admin</label>
        <input id="code" name="code" type="password" autoComplete="current-password" required className="input" aria-invalid={!!state?.error} />
      </div>
      {state?.error && <p role="alert" className="field-error">{state.error}</p>}
      <Button type="submit" loading={pending} className="w-full">Masuk</Button>
    </form>
  );
}
