import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { COLORS, plainCartonMaterials } from "@/scene/materials";
import { createStage } from "@/scene/stage";

const LOAD = { long: 11, high: 3, deep: 3 };
const PITCH = 0.52;
const SIZE = 0.485;
/** The one that was not counted exactly: top layer, front row, where it can be seen. */
const MISS = { x: 7, y: 2, z: 2 };

/** A flatbed carrying 11 × 3 × 3 = 99 cartons, 98 solid and one outlined. */
export function createTruckScene({ host, reduceMotion }: { host: HTMLElement; reduceMotion: boolean }) {
  const truck = new Group();
  let dragged = 0;
  let current = -0.5;

  const { scene, camera, canvas, dispose } = createStage({
    host,
    floorY: 0,
    shadowRadius: 5,
    fit: { halfWidth: 3.75, halfHeight: 1.9, depth: 2 },
    onFrame(dt, distance) {
      // Turns as the visitor scrolls past, plus whatever they drag.
      const r = host.getBoundingClientRect();
      const progress = 1 - (r.top + r.height / 2) / window.innerHeight;
      const scrolled = reduceMotion ? 0 : (Math.min(Math.max(progress, 0), 1) - 0.5) * 0.9;
      const target = -0.5 + scrolled + dragged;
      current += (target - current) * (reduceMotion ? 1 : 1 - Math.exp(-dt * 6));
      truck.rotation.y = current;
      camera.position.set(0, 1.15 + Math.sin(0.33) * distance, Math.cos(0.33) * distance);
      camera.lookAt(0, 1.15, 0);
    },
  });
  scene.add(truck);

  const paint = (color: string) => new MeshStandardMaterial({ color, roughness: 0.6 });
  const add = (geometry: ConstructorParameters<typeof Mesh>[0], color: string, x: number, y: number, z: number) => {
    const m = new Mesh(geometry, paint(color));
    m.castShadow = m.receiveShadow = true;
    m.position.set(x, y, z);
    truck.add(m);
    return m;
  };

  const bedLength = LOAD.long * PITCH + 0.2;
  const bedX = -0.75;
  const bedTop = 0.92;
  add(new BoxGeometry(bedLength, 0.14, LOAD.deep * PITCH + 0.2), COLORS.steel, bedX, bedTop - 0.07, 0);
  add(new BoxGeometry(bedLength + 1.4, 0.16, 0.7), COLORS.ink, bedX + 0.6, bedTop - 0.22, 0);

  const cabX = bedX + bedLength / 2 + 0.75;
  add(new RoundedBoxGeometry(1.2, 1.75, 1.66, 4, 0.12), COLORS.red, cabX, 1.42, 0);
  add(new RoundedBoxGeometry(0.1, 0.66, 1.4, 2, 0.04), COLORS.ink, cabX + 0.58, 1.78, 0);
  for (const z of [0.81, -0.81]) add(new BoxGeometry(0.62, 0.56, 0.06), COLORS.ink, cabX + 0.18, 1.8, z);
  add(new BoxGeometry(0.12, 0.2, 1.6), COLORS.steel, cabX + 0.58, 0.68, 0);

  for (const x of [bedX - 2.2, bedX - 1.4, bedX + 1.7, cabX + 0.1])
    for (const z of [0.72, -0.72]) {
      const tyre = add(new CylinderGeometry(0.37, 0.37, 0.24, 32), COLORS.ink, x, 0.37, z);
      const hub = add(new CylinderGeometry(0.17, 0.17, 0.26, 24), COLORS.steel, x, 0.37, z);
      tyre.rotation.x = hub.rotation.x = Math.PI / 2;
    }

  const slot = (x: number, y: number, z: number) =>
    [
      bedX + (x - (LOAD.long - 1) / 2) * PITCH,
      bedTop + SIZE / 2 + y * (SIZE + 0.012),
      (z - (LOAD.deep - 1) / 2) * PITCH,
    ] as const;

  const cartons = new InstancedMesh(
    new RoundedBoxGeometry(SIZE, SIZE, SIZE, 2, 0.02),
    plainCartonMaterials(),
    LOAD.long * LOAD.high * LOAD.deep - 1,
  );
  cartons.castShadow = cartons.receiveShadow = true;
  const matrix = new Matrix4();
  let n = 0;
  for (let x = 0; x < LOAD.long; x++)
    for (let y = 0; y < LOAD.high; y++)
      for (let z = 0; z < LOAD.deep; z++)
        if (x !== MISS.x || y !== MISS.y || z !== MISS.z)
          cartons.setMatrixAt(n++, matrix.setPosition(...slot(x, y, z)));
  truck.add(cartons);

  // Outline of the missing carton: twelve thin bars, since WebGL lines are 1px.
  const [mx, my, mz] = slot(MISS.x, MISS.y, MISS.z);
  const h = SIZE / 2;
  for (const a of [-h, h])
    for (const b of [-h, h]) {
      add(new BoxGeometry(SIZE, 0.035, 0.035), COLORS.red, mx, my + a, mz + b);
      add(new BoxGeometry(0.035, SIZE, 0.035), COLORS.red, mx + a, my, mz + b);
      add(new BoxGeometry(0.035, 0.035, SIZE), COLORS.red, mx + a, my + b, mz);
    }

  let grabbedAt: number | null = null;
  const onDown = (e: PointerEvent) => {
    grabbedAt = e.clientX;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  };
  const onDrag = (e: PointerEvent) => {
    if (grabbedAt === null) return;
    dragged += (e.clientX - grabbedAt) * 0.008;
    grabbedAt = e.clientX;
  };
  const onUp = () => {
    grabbedAt = null;
    canvas.style.cursor = "grab";
  };
  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onDrag);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  return { dispose };
}
