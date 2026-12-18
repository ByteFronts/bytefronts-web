import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { MAX_SERVERS_PER_OWNER } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import DeleteServerButton from "../DeleteServerButton";

export default async function OwnerView({ userId, suspended }: { userId: string; suspended: boolean }) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("servers")
    .select("id, name, address, is_hidden, hidden_reason")
    .eq("owner_id", userId)
    .order("created_at", { ascending: true });
  const servers = data ?? [];
  const hidden = servers.filter((s) => s.is_hidden).length;
  const atCap = servers.length >= MAX_SERVERS_PER_OWNER;

  const stats = [
    { label: "Servers", value: `${servers.length} / ${MAX_SERVERS_PER_OWNER}` },
    // Suspended owners' servers are hidden from the public by RLS, so none are live.
    { label: "Live", value: suspended ? 0 : servers.length - hidden },
    { label: "Hidden", value: hidden },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Your servers</h1>
          <p className="text-sm text-muted-foreground">Add, edit and remove the servers you list.</p>
        </div>
        {!suspended &&
          (atCap ? (
            <span className={buttonVariants({ variant: "outline", size: "lg" }) + " pointer-events-none w-full opacity-50 sm:w-auto"} aria-disabled>
              Server limit reached
            </span>
          ) : (
            <Link href="/dashboard/servers/new" className={buttonVariants({ size: "lg" }) + " w-full sm:w-auto"}>
              Add server
            </Link>
          ))}
      </div>

      {suspended && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          Your owner account is suspended. Your servers are hidden and can&apos;t be changed.
        </p>
      )}

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map((s) => (
          <Card key={s.label} size="sm">
            <CardHeader>
              <CardDescription>{s.label}</CardDescription>
              <CardTitle className="font-display text-2xl">{s.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Listed servers</CardTitle>
        </CardHeader>
        <CardContent>
          {servers.length === 0 ? (
            <p className="text-sm text-muted-foreground">You haven&apos;t listed a server yet.</p>
          ) : (
            <ul className="divide-y">
              {servers.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <span className="truncate">{s.name}</span>
                      {s.is_hidden ? (
                        <Badge variant="destructive">Hidden</Badge>
                      ) : suspended ? (
                        <Badge variant="secondary">Offline</Badge>
                      ) : (
                        <Badge>Live</Badge>
                      )}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{s.address}</p>
                    {s.is_hidden && (
                      <p className="mt-1 text-xs text-destructive">
                        Hidden by admin: {s.hidden_reason}. Contact us on Discord to resolve it.
                      </p>
                    )}
                  </div>
                  {!suspended && (
                    <div className="flex w-full items-center gap-2 sm:w-auto">
                      <Link
                        href={`/dashboard/servers/${s.id}/edit`}
                        className={buttonVariants({ variant: "outline", size: "lg" }) + " flex-1 sm:flex-none"}
                      >
                        Edit
                      </Link>
                      {!s.is_hidden && <DeleteServerButton id={s.id} name={s.name} />}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
