import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Server } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";
import { EDITIONS, PLAY_STYLES } from "@/lib/config";
import { getServerStatus } from "@/lib/server-status";
import CopyAddress from "@/components/CopyAddress";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { isDiscordInvite } from "@/lib/servers";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Servers" };

const label = (list: readonly { value: string; label: string }[], v: string) =>
  list.find((x) => x.value === v)?.label ?? v;

type Row = {
  id: string;
  name: string;
  address: string;
  edition: string;
  description: string | null;
  play_styles: string[];
  discord_invite: string | null;
};

async function ServerItem({ s }: { s: Row }) {
  const status = await getServerStatus(s.address);
  const light = !status ? "bg-input" : status.online ? "bg-primary" : "bg-destructive";
  return (
    <li id={s.id} className="scroll-mt-24">
      <Card className="grid gap-x-6 gap-y-4 bg-surface p-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
        <span aria-hidden className="hidden h-12 w-12 items-center justify-center rounded-lg bg-secondary sm:flex">
          <span className={`size-2.5 rounded-full ${light}`} />
        </span>
        <div className="min-w-0">
          <h2 className="truncate font-display text-lg font-bold">{s.name}</h2>
          {s.description && <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>}
          <ul className="mt-3 flex flex-wrap gap-2">
            <li>
              <Badge variant="outline">{label(EDITIONS, s.edition)}</Badge>
            </li>
            {s.play_styles.map((p) => (
              <li key={p}>
                <Badge variant="secondary">{label(PLAY_STYLES, p)}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
          <p className="text-sm tabular-nums">
            {status ? (
              status.online ? (
                <>
                  <span className="font-display text-lg font-bold text-primary">{status.playersOnline}</span>
                  <span className="text-muted-foreground"> / {status.playersMax} online</span>
                </>
              ) : (
                <span className="text-destructive">Offline</span>
              )
            ) : (
              <span className="text-muted-foreground">Status unavailable</span>
            )}
          </p>
          <div className="flex items-center gap-3">
            {s.discord_invite && isDiscordInvite(s.discord_invite) && (
              <a href={s.discord_invite} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" rel="noopener noreferrer">
                Discord
              </a>
            )}
            <CopyAddress address={s.address} />
          </div>
        </div>
      </Card>
    </li>
  );
}

async function ServerList() {
  let servers: Row[] = [];
  if (isSupabaseConfigured()) {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("servers")
      .select("id, name, address, edition, description, play_styles, discord_invite")
      .order("created_at", { ascending: false })
      .limit(50);
    servers = data ?? [];
  }

  if (servers.length === 0) {
    return (
      <Card className="items-center gap-0 border border-dashed border-border bg-transparent px-6 py-14 text-center ring-0">
        <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-secondary">
          <Server className="size-5 text-muted-foreground" />
        </span>
        <p className="mt-4 font-display text-lg font-semibold">No servers listed yet</p>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Run a Minecraft server? Be the first to list it, and players who match its play style will find it here.
        </p>
        <Link href="/dashboard" className={cn(buttonVariants({ size: "lg" }), "mt-6 h-10 px-4")}>
          List your server
        </Link>
      </Card>
    );
  }
  return (
    <ul className="space-y-3">
      {servers.map((s) => (
        <ServerItem key={s.id} s={s} />
      ))}
    </ul>
  );
}

export default function ServersPage() {
  return (
    <>
      <SiteHeader current="/servers" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-14 md:pt-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-5xl font-bold tracking-tight">
              Servers
            </h1>
            <p className="mt-4 max-w-md text-muted-foreground">
              Community Minecraft servers from approved owners. Click an address to copy it.
            </p>
          </div>
          <Link href="/dashboard" className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}>
            List your server
          </Link>
        </div>
        <Suspense
          fallback={
            <ul className="space-y-3" aria-label="Loading servers">
              {[0, 1, 2].map((i) => (
                <li key={i} className="h-28 animate-pulse rounded-xl bg-surface ring-1 ring-foreground/10" />
              ))}
            </ul>
          }
        >
          <ServerList />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
