"use client";

import { useFormStatus } from "react-dom";
import { LogOut } from "lucide-react";
import { signOut } from "@/app/register/actions";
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

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="destructive" disabled={pending}>
      {pending ? "Logging out…" : "Log out"}
    </Button>
  );
}

export default function LogoutButton({ className, children }: { className: string; children?: React.ReactNode }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<button type="button" className={className} />}>
        {children ?? (
          <>
            <LogOut className="size-4" aria-hidden />
            Log out
          </>
        )}
      </AlertDialogTrigger>
      {/* Portaled to <body>, outside the dashboard wrapper, so it carries the theme itself. */}
      <AlertDialogContent className="dash dark">
        <AlertDialogHeader>
          <AlertDialogTitle>Log out?</AlertDialogTitle>
          <AlertDialogDescription>You&apos;ll need to log in with Discord again to get back in.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <form action={signOut}>
            <SubmitButton />
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
