export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-svh items-center justify-center bg-plaster">
      <span className="animate-pulse type-caption text-midnight">Loading…</span>
    </div>
  );
}
