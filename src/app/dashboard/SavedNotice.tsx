"use client";

import { useEffect } from "react";
import { CircleCheck } from "lucide-react";
import { SAVED_MESSAGES, type SavedKind } from "./saved";

// Shown once after a save redirects back to the dashboard. The ?saved= param is dropped from the address
// so a refresh or a shared link doesn't show it again.
export default function SavedNotice({ kind }: { kind: SavedKind }) {
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("saved");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }, []);

  return (
    <p
      role="status"
      className="anim-hero mb-6 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300"
    >
      <CircleCheck className="size-4 shrink-0" aria-hidden />
      {SAVED_MESSAGES[kind]}
    </p>
  );
}
