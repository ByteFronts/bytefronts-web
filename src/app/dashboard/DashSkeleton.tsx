// Shown while a dashboard page streams in, so a click gives instant feedback instead of a blank "Loading…".
export default function DashSkeleton() {
  return (
    <div className="dash dark flex flex-1 flex-col bg-background text-foreground md:flex-row" aria-busy="true">
      <div className="hidden shrink-0 border-r bg-card p-4 md:block md:h-dvh md:w-60" />
      <div className="flex-1 space-y-6 p-5 md:p-10">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />
          <div className="grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
          <div className="h-48 animate-pulse rounded-xl bg-muted" />
        </div>
      </div>
    </div>
  );
}
