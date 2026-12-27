import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** How far in from the rim the glass bends light, and by how much (px). */
const BEZEL = 20;
const STRENGTH = 56;

/**
 * Displacement map for a pill of glass: neutral in the middle, pushing the
 * backdrop outward more and more steeply towards the rim, like a lens edge.
 */
function buildLensMap(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const image = ctx.createImageData(width, height);
  const radius = height / 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Vector from the pill's centre line to this pixel.
      const cx = Math.min(Math.max(x + 0.5, radius), width - radius);
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - radius;
      const length = Math.hypot(dx, dy) || 1;
      const depth = Math.min(Math.max((length - (radius - BEZEL)) / BEZEL, 0), 1);
      const bend = 1 - Math.sqrt(1 - depth * depth);
      const i = (y * width + x) * 4;
      image.data[i] = 128 - (dx / length) * bend * 127;
      image.data[i + 1] = 128 - (dy / length) * bend * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/** Only Chromium applies SVG filters to a backdrop. Others keep the frosted version in CSS. */
function canRefract() {
  const brands = (navigator as { userAgentData?: { brands: { brand: string }[] } }).userAgentData
    ?.brands;
  return Boolean(
    brands?.some((b) => b.brand === "Chromium") &&
      window.matchMedia("(min-width: 1024px) and (hover: hover)").matches,
  );
}

/** A pill of clear glass that refracts whatever scrolls behind it. */
export function LiquidGlass({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const filterId = `lens-${useId().replace(/:/g, "")}`;
  const [lens, setLens] = useState<{ map: string; width: number; height: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      const width = Math.round(el.offsetWidth);
      const height = Math.round(el.offsetHeight);
      const map = canRefract() && width > 0 && height > 0 ? buildLensMap(width, height) : null;
      setLens(map ? { map, width, height } : null);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("liquid-glass rounded-full", className)}
      style={lens ? { backdropFilter: `url(#${filterId}) saturate(1.3)` } : undefined}
    >
      {lens && (
        <svg aria-hidden="true" className="absolute h-0 w-0">
          <filter
            id={filterId}
            x="0"
            y="0"
            width={lens.width}
            height={lens.height}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="soft" />
            <feImage href={lens.map} x="0" y="0" width={lens.width} height={lens.height} result="map" />
            <feDisplacementMap
              in="soft"
              in2="map"
              scale={STRENGTH}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}
