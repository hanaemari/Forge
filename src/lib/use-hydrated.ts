"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The store reads from localStorage, so anything derived from it must wait for
 * hydration before rendering — otherwise the server HTML and the first client
 * render disagree. `useSyncExternalStore` gives us false on the server and
 * during hydration, true afterwards, with no effect-driven re-render.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
