import { cache } from "react";
import { notFound } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDiscordIdentity } from "@/lib/profile";

// The few user fields the app reads, taken from the verified JWT claims.
export type ViewerUser = {
  id: string;
  email: string | undefined;
  user_metadata: Record<string, unknown>;
};

export type Viewer = {
  user: ViewerUser;
  role: "player" | "owner" | "admin";
  ownerStatus: "active" | "suspended" | null;
  discordName: string | null;
};

// cache(): one DB round-trip per request however many components call it.
export const getViewer = cache(async (): Promise<Viewer | null> => {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  // getClaims() verifies the JWT locally instead of calling the Auth server (getUser()),
  // saving a network round-trip on every page. The proxy has already refreshed the session.
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;
  const user: ViewerUser = {
    id: claims.sub,
    email: claims.email,
    user_metadata: (claims.user_metadata ?? {}) as Record<string, unknown>,
  };

  // On error (e.g. 42P01, migration not applied) data is null, so the viewer is a player.
  const { data: row } = await supabase
    .from("user_roles")
    .select("role, owner_status, discord_username")
    .eq("user_id", user.id)
    .maybeSingle();

  const role = row?.role === "admin" || row?.role === "owner" ? row.role : "player";
  return {
    user,
    role,
    ownerStatus: row?.owner_status === "active" || row?.owner_status === "suspended" ? row.owner_status : null,
    discordName: row?.discord_username || getDiscordIdentity(user).name,
  };
});

export async function requireAdmin(): Promise<Viewer> {
  const viewer = await getViewer();
  if (viewer?.role !== "admin") notFound();
  return viewer;
}
