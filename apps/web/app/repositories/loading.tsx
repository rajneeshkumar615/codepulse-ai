export default function LoadingRepositories() {
  return (
    <div className="space-y-6">

      <div className="h-10 w-72 animate-pulse rounded-xl bg-muted" />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-60 animate-pulse rounded-2xl border bg-muted/30"
          />
        ))}
      </div>

    </div>
  );
}