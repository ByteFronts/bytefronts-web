import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import LoadError from "./LoadError";

const sentDate = new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" });

// No application yet, waiting for review, or rejected.
export default async function ApplicantView() {
  const supabase = await createClient();
  const { data: application, error } = await supabase
    .from("owner_applications")
    .select("status, reject_reason, server_name, created_at")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) return <LoadError title="Dashboard" what="your application" />;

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
              ? "We'll email you once it's been reviewed, and the result shows here too."
              : rejected
                ? null
                : "Apply to list your server and manage it from here."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pending && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              <dt className="text-muted-foreground">Server</dt>
              <dd className="truncate font-medium">{application.server_name}</dd>
              <dt className="text-muted-foreground">Sent</dt>
              <dd>{sentDate.format(new Date(application.created_at))}</dd>
            </dl>
          )}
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
