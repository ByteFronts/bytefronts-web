import { ListSkeleton } from "@/app/dashboard/DashSkeleton";
import type { Metadata } from "next";
import Link from "next/link";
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
    { label: "Pending applications", n: apps.count, href: "/admin/applications" },
    { label: "Unreviewed flagged changes", n: flagged.count, href: "/admin/audit" },
    { label: "Unreviewed announce failures", n: failed.count, href: "/admin/audit" },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {stats.map((s) => (
        <Link key={s.label} href={s.href} className="rounded-xl transition-opacity hover:opacity-80 focus-visible:outline-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="font-display text-4xl tabular-nums">{s.n ?? "–"}</CardTitle>
              <CardDescription>{s.label}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Admin</h1>
      <Suspense fallback={<ListSkeleton />}>
        <Overview />
      </Suspense>
    </div>
  );
}
