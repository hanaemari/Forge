import type { CommunityStanding } from "@/lib/community";

/**
 * Not a rating. The shape of how someone works with other people, in their
 * teammates' words.
 */
export function TeammateSignals({ standing }: { standing: CommunityStanding }) {
  if (standing.signalCounts.length === 0) {
    return (
      <p className="text-sm text-ink-2">
        Finish a rep and the people you worked alongside will say how it went.
      </p>
    );
  }

  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {standing.signalCounts.map((signal) => (
        <li
          key={signal.id}
          className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3"
        >
          <span className="text-lg" aria-hidden>
            {signal.icon}
          </span>
          <span className="flex-1 text-sm font-semibold">{signal.label}</span>
          <span className="font-display text-lg text-ink-2">
            ×{signal.count}
          </span>
        </li>
      ))}
    </ul>
  );
}
