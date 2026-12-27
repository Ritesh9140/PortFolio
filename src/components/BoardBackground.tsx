import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { board, boardMask } from "@/lib/board";
import { cn } from "@/lib/utils";

const MASK = boardMask(board);

/** The circuit board that the whole page sits on. Text goes on a `.panel`. */
export function BoardBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate min-h-screen bg-background text-foreground">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-trace"
        style={{ maskImage: MASK, WebkitMaskImage: MASK }}
      />
      {children}
    </div>
  );
}

interface Line {
  x: number;
  start: number;
  end: number;
  stops: { x: number; y: number }[];
}

/**
 * A copper line down the left margin, wired to the panel of every section. It
 * lights up as far as the visitor has scrolled.
 */
export function ScrollTrace() {
  const ref = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<Line | null>(null);
  const [reached, setReached] = useState(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const measure = () => {
      const origin = parent.getBoundingClientRect();
      const titles = [...parent.querySelectorAll("[data-stop]")].map((el) => {
        const r = el.getBoundingClientRect();
        return r.top - origin.top + Math.min(r.height, 90) / 2;
      });
      const edge = parent.querySelector(".panel")!.getBoundingClientRect().left;
      const start = parent.querySelector("#home")!.getBoundingClientRect().bottom - origin.top;
      const x = Math.max(9, edge - 36);
      const stops = titles.map((y) => ({ x: Math.max(9, edge + 1), y }));
      setLine({ x, start, end: stops[stops.length - 1].y, stops });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  // The lit end stays a little below the middle of the window.
  const lit = useTransform(scrollY, (y) => {
    if (!line) return 0;
    const head = y + window.innerHeight * 0.62;
    return Math.min(Math.max((head - line.start) / (line.end - line.start), 0), 1);
  });
  const smooth = useSpring(lit, { stiffness: 160, damping: 30 });
  const headY = useTransform(smooth, (v) => (line ? line.start + v * (line.end - line.start) : 0));
  useEffect(() => {
    if (!line) return;
    const count = (y: number) => setReached(line.stops.filter((s) => y >= s.y - 40).length);
    count(headY.get());
    return headY.on("change", count);
  }, [headY, line]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {line && (
        <>
          <div
            className="absolute w-[3px] bg-trace"
            style={{ left: line.x - 1.5, top: line.start, height: line.end - line.start }}
          />
          <motion.div
            className="absolute w-[3px] origin-top bg-copper"
            style={{ left: line.x - 1.5, top: line.start, height: line.end - line.start, scaleY: smooth }}
          />
          <svg className="absolute inset-0 h-full w-full" fill="none" strokeWidth={3}>
            {line.stops.map((stop, i) => {
              const run = stop.x - line.x;
              return (
                run > 0 && (
                  <path
                    key={stop.y}
                    d={`M${line.x} ${stop.y - run}L${stop.x} ${stop.y}`}
                    className={cn("transition-[stroke] duration-300", i < reached ? "stroke-copper" : "stroke-trace")}
                  />
                )
              );
            })}
          </svg>
          {line.stops.map((stop, i) => (
            <div
              key={stop.y}
              className={cn(
                "absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-background transition-colors duration-300",
                i < reached ? "border-copper" : "border-trace",
              )}
              style={{ left: stop.x, top: stop.y }}
            />
          ))}
          <motion.div
            className="absolute h-4 w-[7px] rounded-sm bg-copper-bright"
            style={{ left: line.x - 3.5, top: -12, y: headY }}
          />
        </>
      )}
    </div>
  );
}
