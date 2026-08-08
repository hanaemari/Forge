"use client";

import { FastForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForge } from "@/lib/store";

/**
 * Explicitly marked as demo scaffolding so nobody mistakes it for a product
 * feature — it exists to fast-forward the reputation story during a pitch.
 */
export function DemoControls() {
  const fastForward = useForge((state) => state.fastForward);
  const reset = useForge((state) => state.reset);

  return (
    <section className="mt-12 rounded-card border border-dashed border-line-strong p-5">
      <p className="text-xs font-bold uppercase tracking-widest text-ink-3">
        Demo controls
      </p>
      <p className="mt-2 max-w-md text-sm text-ink-2">
        Simulate a few weeks of completed work, or wipe everything and start the
        story from the top.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button size="sm" variant="outline" onClick={fastForward}>
          <FastForward className="size-4" aria-hidden />
          Skip ahead a few weeks
        </Button>
        <Button size="sm" variant="ghost" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden />
          Reset demo
        </Button>
      </div>
    </section>
  );
}
