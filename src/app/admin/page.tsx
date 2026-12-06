import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/roles";
import { siteConfig } from "@/lib/config";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: `Admin · ${siteConfig.name}` };

async function Overview() {
  await requireAdmin();
  const supabase = await createClient();
  const head = { count: "exact", head: true } as const;
  const [apps, flagged, failed] = await Promise.all([
    supabase.from("owner_applications").select("id", head).eq("status", "pending"),
    supabase.from("audit_log").select("id", head).eq("is_flagged", true).eq("reviewed", false),
    supabase.from("audit_log").select("id", head).eq("action", "announce_failed").eq("reviewed", false),
  ]);
  const stats = [
    { label: "Pending applications", n: apps.count },
    { label: "Unreviewed flagged changes", n: flagged.count },
    { label: "Unreviewed announce failures", n: failed.count },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardHeader>
            <CardTitle className="font-display text-4xl tabular-nums">{s.n ?? "–"}</CardTitle>
            <CardDescription>{s.label}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Admin</h1>
      <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
        <Overview />
      </Suspense>
    </div>
  );
}
