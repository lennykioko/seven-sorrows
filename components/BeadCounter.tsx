"use client";

import { useState } from "react";

type Props = {
  count: number;
  label: string; // e.g. "Hail Mary"
  withOurFather?: boolean;
};

// Tap the beads as you pray. Purely a quiet aid — nothing is saved.
export function BeadCounter({ count, label, withOurFather = false }: Props) {
  const total = count + (withOurFather ? 1 : 0);
  const [done, setDone] = useState(0);
  const finished = done >= total;

  function beadLabel(i: number) {
    if (withOurFather && i === 0) return "Our Father";
    const n = withOurFather ? i : i + 1;
    return `${label} ${n} of ${count}`;
  }

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={`Bead counter: ${withOurFather ? "1 Our Father and " : ""}${count} ${label}s`}>
      {Array.from({ length: total }, (_, i) => {
        const isOF = withOurFather && i === 0;
        const prayed = i < done;
        return (
          <button
            key={i}
            type="button"
            onClick={() => setDone(prayed ? i : i + 1)}
            aria-label={beadLabel(i)}
            aria-pressed={prayed}
            className={`shrink-0 rounded-full border-2 transition-colors ${
              isOF ? "h-7 w-7 mr-1" : "h-6 w-6"
            } ${
              prayed
                ? "bg-accent border-accent"
                : "bg-surface border-accent/40 hover:border-accent"
            }`}
          />
        );
      })}
      <span className="ml-1 text-[12px] font-bold text-text-muted tabular-nums" aria-live="polite">
        {finished ? "Done ✓" : `${done}/${total}`}
      </span>
      {done > 0 ? (
        <button
          type="button"
          onClick={() => setDone(0)}
          className="text-[12px] font-bold text-text-muted underline underline-offset-2 hover:text-accent"
        >
          Reset
        </button>
      ) : null}
    </div>
  );
}
