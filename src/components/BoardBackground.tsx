import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTheme } from "@/hooks/use-theme";
import { board, boardImage } from "@/lib/board";
import { cn } from "@/lib/utils";

const IMAGES = {
  dark: boardImage(board, { trace: "#134b62", silk: "#1f5c74", pad: "#29586b" }),
  light: boardImage(board, { trace: "#e6e9e3", silk: "#d6dbd3", pad: "#dcd9c4" }),
};

/** The circuit board that the whole page sits on. */
export function BoardBackground({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ backgroundImage: IMAGES[theme] }}>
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
 * A copper line down the left margin with a pad at every section heading. It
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
        return { x: r.left, y: r.top - origin.top + Math.min(r.height, 90) / 2 };
      });
      const left = Math.min(...titles.map((t) => t.x));
      const start = parent.querySelector("#about")!.getBoundingClientRect().top - origin.top;
      const x = Math.max(9, left - 58);
      const stops = titles.map((t) => ({ x: Math.max(9, left - 22), y: t.y }));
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
                <g
                  key={stop.y}
                  className={cn("transition-[stroke] duration-300", i < reached ? "stroke-copper" : "stroke-trace")}
                >
                  {run > 0 && <path d={`M${line.x} ${stop.y - run}L${stop.x} ${stop.y}`} />}
                  <circle cx={stop.x} cy={stop.y} r={5.5} className="fill-background" />
                </g>
              );
            })}
          </svg>
          <motion.div
            className="absolute h-4 w-[7px] rounded-sm bg-copper-bright"
            style={{ left: line.x - 3.5, top: -12, y: headY }}
          />
        </>
      )}
    </div>
  );
}
