import { cn } from "@/lib/utils";

/** A row of chips printed with tool names, wired together and off the page edge. */
export function ChipRow({ names, className }: { names: string[]; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("chip-row", className)}>
      {names.map((name) => (
        <span key={name} className="chip">
          {name}
        </span>
      ))}
    </div>
  );
}

export function SectionHeading({ title, chips }: { title: string; chips?: string[] }) {
  return (
    <div className="flex items-center justify-between gap-12">
      <h2 data-stop className="section-title">
        {title}
      </h2>
      {chips && <ChipRow names={chips} className="hidden lg:flex" />}
    </div>
  );
}
