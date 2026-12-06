"use client";

import { useActionState } from "react";
import { markAuditReviewed, setOwnerStatus, setServerHidden } from "./actions";
import type { FormState } from "@/app/register/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FormError({ children }: { children: React.ReactNode }) {
  return <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{children}</p>;
}

export function HideForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(setServerHidden, {});
  return (
    <form action={action} className="flex flex-wrap items-start gap-2">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="hidden" value="true" />
      <Input
        name="reason"
        maxLength={200}
        required
        placeholder="Reason (shown to owner)"
        aria-label="Hide reason"
        aria-invalid={state.fieldErrors?.reason ? true : undefined}
        className="w-64"
      />
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "Hiding…" : "Hide"}
      </Button>
      {state.fieldErrors?.reason && <p className="w-full text-sm text-destructive">{state.fieldErrors.reason[0]}</p>}
      {state.error && <FormError>{state.error}</FormError>}
    </form>
  );
}

export function UnhideForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(setServerHidden, {});
  return (
    <form action={action} className="space-y-2">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="hidden" value="false" />
      {state.error && <FormError>{state.error}</FormError>}
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "Unhiding…" : "Unhide"}
      </Button>
    </form>
  );
}

export function OwnerStatusForm({ userId, status }: { userId: string; status: "active" | "suspended" }) {
  const [state, action, pending] = useActionState<FormState, FormData>(setOwnerStatus, {});
  const suspend = status === "active";
  return (
    <form action={action} className="space-y-2">
      <input type="hidden" name="user_id" value={userId} />
      <input type="hidden" name="status" value={suspend ? "suspended" : "active"} />
      {state.error && <FormError>{state.error}</FormError>}
      <Button type="submit" variant={suspend ? "destructive" : "outline"} disabled={pending}>
        {pending ? "Saving…" : suspend ? "Suspend" : "Reinstate"}
      </Button>
    </form>
  );
}

export function AuditForm({ children }: { children: React.ReactNode }) {
  const [state, action, pending] = useActionState<FormState, FormData>(markAuditReviewed, {});
  return (
    <form action={action} className="space-y-4">
      {children}
      {state.error && <FormError>{state.error}</FormError>}
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Mark reviewed"}
      </Button>
    </form>
  );
}
