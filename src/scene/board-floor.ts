import {
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
} from "three";
import { board, paintTraces } from "@/lib/board";

/** Chips named after tools on the resume, standing clear of the page text. */
/** Set back far enough that the text cards never cut a name in half. */
const CHIPS = [
  { name: "SQL", x: -5.7, z: -10.6, w: 2.9, d: 1.9 },
  { name: "Python", x: 8, z: -9.4, w: 3.3, d: 1.9 },
  { name: "Power BI", x: -9.6, z: -10.8, w: 4, d: 2.2 },
  { name: "MLflow", x: 11, z: -15, w: 3.8, d: 2.2 },
];
const CAPACITORS = [
  [-3.4, -5.6, 0.42], [-2.7, -8, 0.32], [4.1, -8.2, 0.42], [5.2, -9.4, 0.32],
];
/** Signal lines on the floor, as x, z corners. All of them meet at the conveyor. */
const WIRES = [
  [[-5.7, -9.5], [-5.7, -5.6], [-0.6, -0.5]],
  [[-5, -9.5], [-5, -5.4], [-0.6, -1]],
  [[8, -8.4], [8, -7.9], [0.6, -0.5]],
  [[7.3, -8.4], [7.3, -7.7], [0.6, -1]],
  [[-9.6, -9.6], [-9.6, -8.5], [-1, 0.1]],
  [[11, -13.8], [11, -10], [1, 0]],
  [[0, 0.6], [0, 14]],
  [[-0.5, 0.6], [-0.5, 5], [-1.5, 6], [-1.5, 14]],
  [[0.5, 0.6], [0.5, 5], [1.5, 6], [1.5, 14]],
];
const PULSES_PER_WIRE = 2;

function labelTexture(text: string, aspect: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = Math.round(512 / aspect);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#1f2529";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#3b444a";
  ctx.beginPath();
  ctx.arc(44, canvas.height - 44, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#eef2f3";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Tall lettering, because the board is seen at a shallow angle.
  ctx.font = '700 170px "Barlow Condensed", "Arial Narrow", sans-serif';
  ctx.fillText(text, 256, canvas.height / 2, 420);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

export interface FloorColors {
  trace: string;
  wire: string;
  pulse: string;
}

export function createBoardFloor(floorY: number) {
  const group = new Group();
  group.position.y = floorY;

  // Fine traces, fading into the page background with distance
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2048;
  paintTraces(canvas.getContext("2d")!, board);
  const traces = new CanvasTexture(canvas);
  traces.wrapS = traces.wrapT = RepeatWrapping;
  traces.repeat.set(2.4, 2.4);
  traces.anisotropy = 16;
  const fadeCanvas = document.createElement("canvas");
  fadeCanvas.width = fadeCanvas.height = 256;
  const fadeCtx = fadeCanvas.getContext("2d")!;
  const gradient = fadeCtx.createRadialGradient(128, 128, 30, 128, 128, 126);
  gradient.addColorStop(0, "#fff");
  gradient.addColorStop(0.55, "#aaa");
  gradient.addColorStop(1, "#000");
  fadeCtx.fillStyle = gradient;
  fadeCtx.fillRect(0, 0, 256, 256);
  const sheetMaterial = new MeshBasicMaterial({
    map: traces,
    alphaMap: new CanvasTexture(fadeCanvas),
    transparent: true,
    depthWrite: false,
  });
  const sheet = new Mesh(new PlaneGeometry(46, 46), sheetMaterial);
  sheet.rotation.x = -Math.PI / 2;
  sheet.position.y = 0.004;
  group.add(sheet);

  // Signal lines
  const wireMaterial = new MeshBasicMaterial();
  const lengths: number[] = [];
  for (const wire of WIRES) {
    let total = 0;
    for (let i = 1; i < wire.length; i++) {
      const [ax, az] = wire[i - 1];
      const [bx, bz] = wire[i];
      const length = Math.hypot(bx - ax, bz - az);
      const segment = new Mesh(new BoxGeometry(length + 0.07, 0.012, 0.075), wireMaterial);
      segment.position.set((ax + bx) / 2, 0.012, (az + bz) / 2);
      segment.rotation.y = -Math.atan2(bz - az, bx - ax);
      group.add(segment);
      total += length;
    }
    lengths.push(total);
  }

  const solid = (color: string, roughness = 0.6) => new MeshStandardMaterial({ color, roughness });
  const place = (mesh: Mesh, x: number, y: number, z: number) => {
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  };

  for (const { name, x, z, w, d } of CHIPS) {
    const side = solid("#15191c");
    const top = new MeshStandardMaterial({ map: labelTexture(name, w / d), roughness: 0.7 });
    place(new Mesh(new BoxGeometry(w, 0.5, d), [side, side, top, side, side, side]), x, 0.36, z);
    const perSide = Math.round(w / 0.42);
    const legs = new InstancedMesh(new BoxGeometry(0.17, 0.3, 0.34), solid("#d8dcdd", 0.35), perSide * 2);
    const matrix = new Matrix4();
    for (let i = 0; i < perSide; i++)
      for (const s of [0, 1])
        legs.setMatrixAt(
          i * 2 + s,
          matrix.setPosition(((i + 0.5) / perSide - 0.5) * w, 0, (s ? 1 : -1) * (d / 2 + 0.15)),
        );
    place(legs, x, 0.15, z);
  }
  for (const [x, z, r] of CAPACITORS) {
    place(new Mesh(new CylinderGeometry(r, r, r * 2.6, 32), solid("#c8102e")), x, r * 1.3, z);
    place(new Mesh(new CylinderGeometry(r * 0.88, r * 0.88, 0.03, 32), solid("#d8dcdd", 0.35)), x, r * 2.61, z);
  }

  // Pulses of data running along the lines
  const pulseMaterial = new MeshBasicMaterial();
  const pulses = new InstancedMesh(
    new BoxGeometry(0.34, 0.03, 0.13),
    pulseMaterial,
    WIRES.length * PULSES_PER_WIRE,
  );
  pulses.frustumCulled = false;
  group.add(pulses);
  const matrix = new Matrix4();
  let travelled = 0;

  const update = (dt: number) => {
    travelled += dt * 2.1;
    WIRES.forEach((wire, w) => {
      for (let p = 0; p < PULSES_PER_WIRE; p++) {
        let left = (travelled + (p / PULSES_PER_WIRE) * lengths[w] + w * 1.7) % lengths[w];
        let i = 1;
        let length = 0;
        for (; i < wire.length; i++) {
          length = Math.hypot(wire[i][0] - wire[i - 1][0], wire[i][1] - wire[i - 1][1]);
          if (left <= length || i === wire.length - 1) break;
          left -= length;
        }
        const [ax, az] = wire[i - 1];
        const [bx, bz] = wire[i];
        const t = Math.min(left / length, 1);
        matrix.makeRotationY(-Math.atan2(bz - az, bx - ax));
        matrix.setPosition(ax + (bx - ax) * t, 0.03, az + (bz - az) * t);
        pulses.setMatrixAt(w * PULSES_PER_WIRE + p, matrix);
      }
    });
    pulses.instanceMatrix.needsUpdate = true;
  };
  update(0);

  return {
    group,
    update,
    setColors({ trace, wire, pulse }: FloorColors) {
      sheetMaterial.color.set(trace);
      wireMaterial.color.set(wire);
      pulseMaterial.color.set(pulse);
    },
  };
}
