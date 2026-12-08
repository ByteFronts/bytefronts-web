import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { supabaseKey, supabaseUrl } from "./env";

export function isSupabaseConfigured() {
  return Boolean(supabaseUrl && supabaseKey);
}

export async function createClient() {
  // Request-time only: Supabase's session check calls Date.now(), which breaks prerendering (e.g. not-found shells).
  await connection();
  const cookieStore = await cookies();

  return createServerClient(
    supabaseUrl!,
    supabaseKey!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component: safe to ignore, the proxy refreshes sessions.
          }
        },
      },
    },
  );
}
