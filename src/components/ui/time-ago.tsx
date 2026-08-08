"use client";

import { timeAgo } from "@/lib/utils";
import { useHydrated } from "@/lib/use-hydrated";

/**
 * Relative times must be client-only. The seeded clock is fixed when its module
 * is evaluated — at build time for prerendered pages, at process start for the
 * dev server — so a server-rendered "2h ago" drifts from the client's "3h ago"
 * the moment the wall clock crosses an hour. Rendering after hydration keeps
 * the two in agreement.
 */
export function TimeAgo({
  iso,
  className,
}: {
  iso: string;
  className?: string;
}) {
  const hydrated = useHydrated();
  return (
    <span className={className}>{hydrated ? timeAgo(iso) : " "}</span>
  );
}
