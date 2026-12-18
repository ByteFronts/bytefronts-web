import { ListSkeleton } from "@/app/dashboard/DashSkeleton";
import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/roles";
import { siteConfig } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { HideForm, UnhideForm } from "../AdminForms";
import DeleteServerButton from "@/app/dashboard/DeleteServerButton";

export const metadata: Metadata = { title: `Servers · Admin · ${siteConfig.name}` };

async function List({ searchParams }: { searchParams: PageProps<"/admin/servers">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const raw = Array.isArray(sp.q) ? sp.q[0] : sp.q;
  // PostgREST or() breaks on , ( ) " \ ; ilike treats % and _ as wildcards.
  const q = (raw ?? "").trim().slice(0, 64).replace(/[,()"\\]/g, " ").replace(/[%_]/g, "\\$&");

  const supabase = await createClient();
  let query = supabase
    .from("servers")
    .select("id, owner_id, name, address, is_hidden, hidden_reason, created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  if (q) query = query.or(`name.ilike.%${q}%,address.ilike.%${q}%`);
  const { data: servers } = await query;

  const ownerIds = [...new Set((servers ?? []).map((s) => s.owner_id))];
  const { data: roles } = ownerIds.length
    ? await supabase.from("user_roles").select("user_id, discord_username, owner_status").in("user_id", ownerIds)
    : { data: [] };
  const names = new Map((roles ?? []).map((r) => [r.user_id, r.discord_username]));
  const suspended = new Set((roles ?? []).filter((r) => r.owner_status === "suspended").map((r) => r.user_id));

  return (
    <>
      <form className="mb-6 flex gap-2" role="search">
        <Input
          name="q"
          defaultValue={raw?.slice(0, 64) ?? ""}
          maxLength={64}
          placeholder="Filter by name or address"
          aria-label="Filter servers"
          className="max-w-sm"
        />
        <Button type="submit" variant="outline">
          Filter
        </Button>
      </form>
      {!servers?.length ? (
        <p className="rounded-lg border px-6 py-10 text-muted-foreground">No servers found.</p>
      ) : (
        <ul className="space-y-3">
          {servers.map((s) => (
            <li key={s.id}>
              <Card size="sm">
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="truncate font-medium">{s.name}</h2>
                    <div className="flex gap-2">
                      {suspended.has(s.owner_id) && <Badge variant="secondary">Owner suspended</Badge>}
                      {s.is_hidden && <Badge variant="destructive">Hidden</Badge>}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {s.address} · {names.get(s.owner_id) ?? s.owner_id.slice(0, 8)}
                  </p>
                  {s.is_hidden && <p className="text-sm">Reason: {s.hidden_reason}</p>}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    {s.is_hidden ? <UnhideForm id={s.id} /> : <HideForm id={s.id} />}
                    <DeleteServerButton id={s.id} name={s.name} />
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function ServersPage(props: PageProps<"/admin/servers">) {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Servers</h1>
      <Suspense fallback={<ListSkeleton />}>
        <List searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
