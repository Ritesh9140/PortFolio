import { useEffect, useRef, useState } from "react";
import type { ExperienceItem } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

export function TruckFigure({ exact, total, title, note }: NonNullable<ExperienceItem["accuracy"]>) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");

  // Built only when it is about to come into view.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let scene: { dispose: () => void } | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("@/scene/truck-scene")
          .then(({ createTruckScene }) => {
            if (cancelled) return;
            scene = createTruckScene({
              host,
              reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            });
            setState("ready");
          })
          .catch((error) => {
            console.warn("3D truck unavailable.", error);
            if (!cancelled) setState("failed");
          });
      },
      { rootMargin: "400px" },
    );
    observer.observe(host);
    return () => {
      cancelled = true;
      observer.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <figure className="flex flex-col border-2 border-border bg-card">
      <figcaption className="px-6 pt-6 sm:px-8 sm:pt-8">
        <span className="block font-display text-7xl leading-[0.85] sm:text-8xl">
          {exact} of {total}
        </span>
        <span className="mt-3 block max-w-[24rem] text-xl leading-snug">{title}</span>
      </figcaption>
      <div
        ref={hostRef}
        role="img"
        aria-label={`Truck loaded with ${total} boxes, ${exact} solid and ${total - exact} drawn as a red outline`}
        className={cn("relative min-h-[17rem] flex-1 sm:min-h-[21rem]", state === "failed" && "hidden")}
      />
      <p className="px-6 pb-6 text-base sm:px-8 sm:pb-8">
        {note}
        {state === "ready" && " Drag the truck to turn it."}
      </p>
    </figure>
  );
}
