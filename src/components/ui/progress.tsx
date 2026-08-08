import { cn } from "@/lib/utils";

export function ProgressBar({
  have,
  need,
  className,
}: {
  have: number;
  need: number;
  className?: string;
}) {
  const pct = need === 0 ? 100 : Math.min(100, (have / need) * 100);
  return (
    <div
      className={cn("h-2.5 w-full overflow-hidden rounded-full bg-paper-2", className)}
      role="progressbar"
      aria-valuenow={Math.min(have, need)}
      aria-valuemin={0}
      aria-valuemax={need}
    >
      <div
        className="h-full rounded-full bg-ember transition-[width] duration-700 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/** Discrete pips read better than a bar for "1 of 3 reps". */
export function RepPips({ have, need }: { have: number; need: number }) {
  return (
    <div className="flex gap-1.5" aria-hidden>
      {Array.from({ length: need }, (_, index) => (
        <span
          key={index}
          className={cn(
            "size-3 rounded-full border transition-colors duration-500",
            index < have
              ? "border-ember-dark bg-ember"
              : "border-line-strong bg-paper-2",
          )}
        />
      ))}
    </div>
  );
}
