import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Submit and Cancel for dashboard forms. Cancel goes back to the dashboard without saving.
export default function FormFooter({
  pending,
  label,
  pendingLabel,
}: {
  pending: boolean;
  label: string;
  pendingLabel: string;
}) {
  return (
    <div className="flex flex-col-reverse gap-2 border-t pt-5 sm:flex-row sm:justify-end">
      <Link href="/dashboard" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-10 px-4")}>
        Cancel
      </Link>
      <Button type="submit" size="lg" disabled={pending} aria-busy={pending} className="h-10 px-4">
        {pending && <Loader2 className="animate-spin" aria-hidden />}
        {pending ? pendingLabel : label}
      </Button>
    </div>
  );
}
