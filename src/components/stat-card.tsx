export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-teal-900/10 bg-white/75 p-4 shadow-sm shadow-teal-900/5 backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--ink-muted)]">
        {label}
      </p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
        {value}
      </p>
      {hint ? (
        <p className="mt-1 text-xs text-[var(--ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}
