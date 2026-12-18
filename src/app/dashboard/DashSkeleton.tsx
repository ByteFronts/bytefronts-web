// Placeholders shown while dashboard pages stream in, so a click gives instant feedback.

// Content area only: used inside the shared shell, where the sidebar is already on screen.
export function ContentSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />
      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
      <div className="h-48 animate-pulse rounded-xl bg-muted" />
    </div>
  );
}

// Rows of cards: for admin lists that load below their own page title.
export function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
      ))}
    </div>
  );
}

// Whole shell (sidebar + content): used on a first load, before the signed-in user is known.
export default function DashSkeleton() {
  return (
    <div className="dash dark flex flex-1 flex-col bg-background text-foreground md:flex-row">
      <div className="hidden shrink-0 border-r bg-card p-4 md:block md:h-dvh md:w-60" />
      <div className="flex-1 p-5 md:p-10">
        <div className="mx-auto max-w-3xl">
          <ContentSkeleton />
        </div>
      </div>
    </div>
  );
}
