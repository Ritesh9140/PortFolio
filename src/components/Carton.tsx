import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A cardboard box drawn with a lit top and a shaded side; children go on its label. */
export function Carton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("carton", className)}>
      <div className="carton-label">{children}</div>
    </div>
  );
}

/** One ruled cell of a shipping label. */
export function LabelCell({
  name,
  children,
  className,
}: {
  name: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-4 py-3 sm:px-5", className)}>
      <p className="text-sm text-[#5a5f63]">{name}</p>
      {children}
    </div>
  );
}
