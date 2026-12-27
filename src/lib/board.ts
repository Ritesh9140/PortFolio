/**
 * Lays out a circuit board on a square grid that wraps at the edges, so it can
 * tile. The page background and the floor of the 3D scene both draw from it.
 */

type Point = [x: number, y: number];

interface Part {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export interface BoardLayout {
  size: number;
  traces: Point[][];
  parts: Part[];
}

const HEADINGS: Point[] = [
  [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1],
];

/** Small seeded generator, so the board is the same on every visit. */
function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function layoutBoard(size = 60, seed = 9140): BoardLayout {
  const random = seededRandom(seed);
  const used = new Uint8Array(size * size);
  const at = (x: number, y: number) =>
    (((y % size) + size) % size) * size + (((x % size) + size) % size);
  const int = (n: number) => Math.floor(random() * n);

  const parts: Part[] = [];
  const kinds = [
    { w: 7, h: 4, prefix: "U" },
    { w: 3, h: 1, prefix: "R" },
    { w: 2, h: 2, prefix: "C" },
    { w: 3, h: 1, prefix: "R" },
  ];
  for (let tries = 0; parts.length < 16 && tries < 400; tries++) {
    const { w, h, prefix } = kinds[parts.length % kinds.length];
    const x = 1 + int(size - w - 2);
    const y = 1 + int(size - h - 2);
    const cells: number[] = [];
    for (let i = -2; i <= w + 1; i++) for (let j = -2; j <= h + 1; j++) cells.push(at(x + i, y + j));
    if (cells.some((c) => used[c])) continue;
    cells.forEach((c) => (used[c] = 1));
    parts.push({ x, y, w, h, label: `${prefix}${parts.length + 3}` });
  }

  const traces: Point[][] = [];
  for (let tries = 0; tries < 2600; tries++) {
    let x = int(size);
    let y = int(size);
    if (used[at(x, y)]) continue;
    let heading = int(4) * 2;
    const points: Point[] = [[x, y]];
    const cells = [at(x, y)];
    const goal = 7 + int(30);
    let run = 3 + int(10);
    while (cells.length < goal) {
      const [dx, dy] = HEADINGS[heading];
      const next = at(x + dx, y + dy);
      // A diagonal step must not cut between two occupied corners.
      const blocked =
        used[next] || cells.includes(next) || (dx && dy && used[at(x + dx, y)] && used[at(x, y + dy)]);
      if (blocked) break;
      x += dx;
      y += dy;
      cells.push(next);
      if (--run <= 0) {
        points.push([x, y]);
        // Boards route straight and only pass through 45°.
        const turn = random() < 0.5 ? 1 : 7;
        heading = (heading + turn) % 8;
        run = heading % 2 ? 1 + int(4) : 4 + int(12);
      }
    }
    if (cells.length < 6) continue;
    points.push([x, y]);
    cells.forEach((c) => (used[c] = 1));
    traces.push(points);
  }
  return { size, traces, parts };
}

/** Shifts needed so a shape crossing the edge also appears on the other side. */
function wraps(points: Point[], size: number) {
  const shifts: Point[] = [];
  for (const dx of [-size, 0, size])
    for (const dy of [-size, 0, size])
      if (points.some(([x, y]) => x + dx > -1 && x + dx < size + 1 && y + dy > -1 && y + dy < size + 1))
        shifts.push([dx, dy]);
  return shifts;
}

export interface BoardColors {
  trace: string;
  silk: string;
  pad: string;
}

/** The board as a tiling CSS background image. */
export function boardImage({ size, traces, parts }: BoardLayout, colors: BoardColors, cell = 24) {
  const paths: string[] = [];
  const vias: string[] = [];
  for (const points of traces)
    for (const [dx, dy] of wraps(points, size)) {
      const at = points.map(([x, y]) => [(x + dx + 0.5) * cell, (y + dy + 0.5) * cell]);
      paths.push(`M${at.map((p) => p.join(" ")).join("L")}`);
      for (const [x, y] of [at[0], at[at.length - 1]])
        vias.push(`M${x - 4.5} ${y}a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0`);
    }
  const outlines: string[] = [];
  const pads: string[] = [];
  const labels: string[] = [];
  for (const { x, y, w, h, label } of parts) {
    const [px, py, pw, ph] = [x * cell, y * cell, w * cell, h * cell];
    outlines.push(`M${px} ${py}h${pw}v${ph}h${-pw}z`);
    if (h > 2)
      for (let i = 0; i < w; i++)
        for (const top of [py - 9, py + ph + 1]) pads.push(`M${px + i * cell + 8} ${top}h8v8h-8z`);
    else for (const left of [px + 3, px + pw - 13]) pads.push(`M${left} ${py + 4}h10v${ph - 8}h-10z`);
    labels.push(`<text x="${px + pw + 7}" y="${py + ph / 2 + 5}">${label}</text>`);
  }
  const side = size * cell;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${side}" height="${side}" fill="none">` +
    `<g stroke="${colors.trace}" stroke-width="3" stroke-linejoin="round"><path d="${paths.join("")}"/><path d="${vias.join("")}"/></g>` +
    `<path d="${outlines.join("")}" stroke="${colors.silk}" stroke-width="1.5"/><path d="${pads.join("")}" fill="${colors.pad}"/>` +
    `<g fill="${colors.silk}" font-family="Arial,sans-serif" font-size="13">${labels.join("")}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** The traces alone, in white, for use as a tinted 3D texture. */
export function paintTraces(ctx: CanvasRenderingContext2D, { size, traces }: BoardLayout) {
  const cell = ctx.canvas.width / size;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = cell * 0.17;
  ctx.lineJoin = "round";
  for (const points of traces)
    for (const [dx, dy] of wraps(points, size)) {
      const at = points.map(([x, y]) => [(x + dx + 0.5) * cell, (y + dy + 0.5) * cell]);
      ctx.beginPath();
      at.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      for (const [x, y] of [at[0], at[at.length - 1]]) {
        ctx.beginPath();
        ctx.arc(x, y, cell * 0.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
}

export const board = layoutBoard();
