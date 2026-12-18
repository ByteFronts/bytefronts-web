"use client";

import { useActionState } from "react";
import { approveApplication, rejectApplication } from "../../actions";
import type { FormState } from "@/app/register/actions";
import { FormError } from "../../AdminForms";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ApproveForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(approveApplication, {});
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      {state.error && <FormError>{state.error}</FormError>}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Approving…" : "Approve"}
      </Button>
    </form>
  );
}

export function RejectForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(rejectApplication, {});
  const reasonError = state.fieldErrors?.reason?.[0];
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="reason" className="text-xs font-medium text-muted-foreground">
            Reject reason
          </label>
          <span className="text-xs text-muted-foreground">Shown to the applicant</span>
        </div>
        <Textarea id="reason" name="reason" rows={3} maxLength={200} required aria-invalid={reasonError ? true : undefined} />
        {reasonError && <p className="text-xs text-destructive">{reasonError}</p>}
      </div>
      {state.error && <FormError>{state.error}</FormError>}
      <Button type="submit" variant="outline" disabled={pending} className="w-full">
        {pending ? "Rejecting…" : "Reject"}
      </Button>
    </form>
  );
}
