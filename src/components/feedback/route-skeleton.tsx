export function RouteSkeleton() {
  return (
    <div aria-label="Loading page" aria-busy="true" className="animate-pulse">
      <div className="h-3 w-24 rounded bg-[#e5e9e7]" />
      <div className="mt-4 h-8 w-56 rounded bg-[#e0e5e3]" />
      <div className="mt-3 h-4 w-full max-w-xl rounded bg-[#e8ecea]" />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => <div key={item} className="h-32 rounded-xl border border-border bg-surface" />)}
      </div>
      <div className="mt-4 h-72 rounded-xl border border-border bg-surface" />
    </div>
  );
}
