import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { card } from "./card";

// No application yet, waiting for review, or rejected.
export default async function ApplicantView() {
  const supabase = await createClient();
  const { data: application } = await supabase
    .from("owner_applications")
    .select("status, reject_reason")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (application?.status === "pending") {
    return (
      <div className={card}>
        <h2 className="font-display text-2xl font-bold">Your application is waiting for review</h2>
        <p className="mt-3 text-sm text-muted">We&apos;ll let you know here once it&apos;s been looked at.</p>
      </div>
    );
  }

  if (application?.status === "rejected") {
    return (
      <div className={card}>
        <h2 className="font-display text-2xl font-bold">Application not approved</h2>
        {application.reject_reason && (
          <p className="mt-3 text-sm text-muted">
            <span className="font-medium text-fg">Reason:</span> {application.reject_reason}
          </p>
        )}
        <Link href="/dashboard/apply" className="btn btn-brand mt-6 w-full">
          Apply again
        </Link>
      </div>
    );
  }

  return (
    <div className={card}>
      <h2 className="font-display text-2xl font-bold">Run a server?</h2>
      <p className="mt-3 text-sm text-muted">Apply to list your server and manage it from here.</p>
      <Link href="/dashboard/apply" className="btn btn-brand mt-6 w-full">
        Become a server owner
      </Link>
    </div>
  );
}
