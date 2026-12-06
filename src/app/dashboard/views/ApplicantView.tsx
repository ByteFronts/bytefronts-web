import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// No application yet, waiting for review, or rejected.
export default async function ApplicantView() {
  const supabase = await createClient();
  const { data: application } = await supabase
    .from("owner_applications")
    .select("status, reject_reason")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const pending = application?.status === "pending";
  const rejected = application?.status === "rejected";

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {pending ? "Your application is waiting for review" : rejected ? "Application not approved" : "Run a server?"}
            {pending && <Badge variant="secondary">Pending</Badge>}
            {rejected && <Badge variant="destructive">Rejected</Badge>}
          </CardTitle>
          <CardDescription>
            {pending
              ? "We'll let you know here once it's been looked at."
              : rejected
                ? null
                : "Apply to list your server and manage it from here."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {rejected && application.reject_reason && (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Reason:</span> {application.reject_reason}
            </p>
          )}
          {!pending && (
            <Link href="/dashboard/apply" className={buttonVariants()}>
              {rejected ? "Apply again" : "Become a server owner"}
            </Link>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
