import { ListSkeleton } from "@/app/dashboard/DashSkeleton";
import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/roles";
import { siteConfig } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { OwnerStatusForm } from "../AdminForms";

export const metadata: Metadata = { title: `Owners · Admin · ${siteConfig.name}` };

async function List() {
  await requireAdmin();
  const supabase = await createClient();
  const { data: owners } = await supabase
    .from("user_roles")
    .select("user_id, discord_id, discord_username, owner_status")
    .eq("role", "owner")
    .order("updated_at", { ascending: false });

  if (!owners?.length) return <p className="rounded-lg border px-6 py-10 text-muted-foreground">No owners yet.</p>;

  const { data: servers } = await supabase.from("servers").select("owner_id").in("owner_id", owners.map((o) => o.user_id));
  const counts = new Map<string, number>();
  for (const s of servers ?? []) counts.set(s.owner_id, (counts.get(s.owner_id) ?? 0) + 1);

  return (
    <ul className="space-y-3">
      {owners.map((o) => (
        <li key={o.user_id}>
          <Card size="sm">
            <CardContent className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="flex items-center gap-2 font-medium">
                  <span className="truncate">{o.discord_username ?? o.user_id.slice(0, 8)}</span>
                  <Badge variant={o.owner_status === "suspended" ? "destructive" : "default"}>{o.owner_status}</Badge>
                </h2>
                <p className="text-sm text-muted-foreground">
                  {o.discord_id ?? "no Discord ID"} · {counts.get(o.user_id) ?? 0} server(s)
                </p>
              </div>
              <OwnerStatusForm userId={o.user_id} status={o.owner_status === "suspended" ? "suspended" : "active"} />
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default function OwnersPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Owners</h1>
      <Suspense fallback={<ListSkeleton />}>
        <List />
      </Suspense>
    </div>
  );
}
