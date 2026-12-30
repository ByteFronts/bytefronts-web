"use client";

import { useActionState } from "react";
import { deleteServer } from "./servers/actions";
import { FormError } from "@/app/(dash)/admin/AdminForms";
import type { FormState } from "@/app/register/actions";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function DeleteServerButton({ id, name, from }: { id: string; name: string; from?: "dashboard" }) {
  const [state, action, pending] = useActionState<FormState, FormData>(deleteServer, {});
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" size="lg" className="flex-1 sm:flex-none" />}>Delete</AlertDialogTrigger>
      {/* The dialog is portaled to <body>, outside the dashboard wrapper, so it carries the theme itself. */}
      <AlertDialogContent className="dash dark">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {name}?</AlertDialogTitle>
          <AlertDialogDescription>This removes the server from the list for good. It can&apos;t be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        {state.error && <FormError>{state.error}</FormError>}
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <form action={action}>
            <input type="hidden" name="id" value={id} />
            {from && <input type="hidden" name="from" value={from} />}
            <Button type="submit" variant="destructive" disabled={pending}>
              {pending ? "Deleting…" : "Delete server"}
            </Button>
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
