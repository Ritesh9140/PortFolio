const LIVE =
  "M0 28 H70 C82 28 84 74 92 74 C100 74 102 28 114 28 H222 C234 28 236 74 244 74 C252 74 254 28 266 28 H400";

/** Schematic of the liveness check. Not recorded data, and the caption says so. */
export function BlinkDiagram() {
  return (
    <figure>
      <div className="space-y-5">
        <div>
          <p className="text-lg font-semibold">Live face: eyes close, EAR drops</p>
          <svg viewBox="0 0 400 84" aria-hidden="true" className="mt-2 block w-full overflow-visible">
            <path d="M0 83.5H400" className="stroke-border" />
            <path
              d={LIVE}
              fill="none"
              strokeWidth={3}
              strokeLinejoin="round"
              strokeLinecap="round"
              className="stroke-mark"
            />
          </svg>
        </div>
        <div>
          <p className="text-lg font-semibold">Printed photo: EAR never changes</p>
          <svg viewBox="0 0 400 44" aria-hidden="true" className="mt-2 block w-full overflow-visible">
            <path d="M0 43.5H400" className="stroke-border" />
            <path d="M0 16H400" strokeWidth={3} strokeLinecap="round" className="stroke-mark-neutral" />
          </svg>
        </div>
      </div>
      <figcaption className="mt-4 text-base text-muted-foreground">
        Eye Aspect Ratio (EAR) over time. Illustration of the method, not recorded data.
      </figcaption>
    </figure>
  );
}
