import { cn } from "@/lib/utils";

const PIN = 15;
const GAP = 64;

/** A row of chips printed with tool names, wired together and off the page edge. */
export function ChipRow({ names, className }: { names: string[]; className?: string }) {
  let x = 0;
  const chips = names.map((name) => {
    const pins = Math.max(5, Math.ceil((name.length * 12.5 + 44) / PIN));
    const chip = { name, x, pins, width: pins * PIN };
    x += chip.width + GAP;
    return chip;
  });
  const width = x - GAP;
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={96}
      viewBox={`0 0 ${width} 96`}
      className={cn("shrink-0 overflow-visible", className)}
    >
      <g className="stroke-copper" fill="none" strokeWidth={3}>
        {chips.map((chip, i) => {
          const from = chip.x + chip.width;
          const to = chips[i + 1] ? chips[i + 1].x : from + 1200;
          return [0, 1, 2].map((n) => (
            <path key={`${i}-${n}`} d={`M${from} ${36 + n * 12}H${to}`} />
          ));
        })}
      </g>
      {chips.map((chip) => (
        <g key={chip.name}>
          <path
            d={`M${chip.x + 10} 24h${chip.width}v58h${-chip.width}z`}
            fill="#000"
            opacity={0.28}
          />
          {Array.from({ length: chip.pins }, (_, p) => (
            <path
              key={p}
              d={`M${chip.x + p * PIN + 4} 6h7v12h-7zM${chip.x + p * PIN + 4} 78h7v12h-7z`}
              fill="#d8dcdd"
            />
          ))}
          <path d={`M${chip.x} 16h${chip.width}v64h${-chip.width}z`} fill="#1f2529" />
          <path d={`M${chip.x} 80V16H${chip.x + chip.width}`} stroke="#56626a" strokeWidth={2} fill="none" />
          <circle cx={chip.x + 13} cy={67} r={4.5} fill="#3f4a51" />
          <text
            x={chip.x + chip.width / 2}
            y={49}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#eef2f3"
            className="font-display"
            fontSize={29}
          >
            {chip.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function SectionHeading({ title, chips }: { title: string; chips?: string[] }) {
  return (
    <div className="flex items-center justify-between gap-12">
      <h2 data-stop className="section-title">
        {title}
      </h2>
      {chips && <ChipRow names={chips} className="hidden lg:block" />}
    </div>
  );
}
