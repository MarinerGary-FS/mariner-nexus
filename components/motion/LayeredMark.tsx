import type { CSSProperties } from "react";

/*
 * DEC-071/072 — The mark built up part by part. A base render with every part dark, then one lit layer per part,
 * all from the same camera (public/disciplines/layers). The parent sets --b (a continuous beat, 0 = base only):
 * layer i drops into place and lights as --b approaches i, then dims as the next part takes over.
 */
export function LayeredMark({ layers, className }: { layers: string[]; className?: string }) {
  return (
    <div aria-hidden="true" className={className ? `mn-layered-mark ${className}` : "mn-layered-mark"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" decoding="async" loading="lazy" src="/disciplines/layers/base.webp" />
      {layers.map((id, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" data-layer={index + 1} decoding="async" key={id} loading="lazy" src={`/disciplines/layers/${id}.webp`} style={{ "--i": index + 1 } as CSSProperties} />
      ))}
    </div>
  );
}
