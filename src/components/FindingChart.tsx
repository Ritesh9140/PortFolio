import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Finding } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

/**
 * Horizontal bars from one zero baseline. The front face alone carries the
 * value; the lit top and shaded end have a fixed depth on every bar.
 */
export function FindingChart({ title, note, max, bars }: Finding) {
  return (
    <figure className="lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
      <figcaption className="text-balance font-display text-3xl leading-[1.05]">{title}</figcaption>

      <div className="mt-6 space-y-5">
        {bars.map((bar) => (
          <Tooltip key={bar.label}>
            <TooltipTrigger asChild>
              <div tabIndex={0} className="block rounded-sm">
                <span className="text-base text-muted-foreground">{bar.label}</span>
                {/* 5.5rem is kept free so the value fits beside a full-length bar. */}
                <span className="mt-3 flex items-center pr-[5.5rem]">
                  <motion.span
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(bar.value / max) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className={cn("bar-3d block h-7 shrink-0", bar.emphasis && "bar-3d-red")}
                  />
                  <span className="w-0 whitespace-nowrap pl-5 font-display text-4xl leading-none">
                    {bar.display}
                  </span>
                </span>
              </div>
            </TooltipTrigger>
            <TooltipContent className="text-base">{bar.detail}</TooltipContent>
          </Tooltip>
        ))}
      </div>

      <p className="mt-5 text-base leading-relaxed text-muted-foreground">{note}</p>
    </figure>
  );
}
