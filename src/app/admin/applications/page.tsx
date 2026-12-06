import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/roles";
import { siteConfig } from "@/lib/config";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: `Applications · Admin · ${siteConfig.name}` };

async function Pending() {
  await requireAdmin();
  const supabase = await createClient();
  const { data } = await supabase
    .from("owner_applications")
    .select("id, server_name, discord_username, created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: true })
    .limit(50);

  if (!data?.length) {
    return <p className="rounded-lg border px-6 py-10 text-muted-foreground">No pending applications.</p>;
  }
  return (
    <ul className="space-y-3">
      {data.map((a) => (
        <li key={a.id}>
          <Card size="sm">
            <CardContent className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="truncate font-medium">{a.server_name}</h2>
                <p className="text-sm text-muted-foreground">
                  {a.discord_username} · {new Date(a.created_at).toLocaleDateString("en-GB")}
                </p>
              </div>
              <Link href={`/admin/applications/${a.id}`} className={buttonVariants({ variant: "outline" })}>
                Review
              </Link>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Applications</h1>
      <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
        <Pending />
      </Suspense>
    </div>
  );
}
