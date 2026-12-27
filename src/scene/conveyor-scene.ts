import {
  Box3,
  BoxGeometry,
  CircleGeometry,
  CylinderGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Raycaster,
  RingGeometry,
  SRGBColorSpace,
  TextureLoader,
  TorusGeometry,
  Vector2,
  Vector3,
  type Object3D,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  COLORS,
  beltTexture,
  cartonMaterials,
  counterDisplay,
  disposeTree,
  weaveTexture,
} from "@/scene/materials";
import { createBoardFloor, type FloorColors } from "@/scene/board-floor";
import { createStage } from "@/scene/stage";

const TURN = Math.PI * 2;
const BELT = { inner: 2.45, outer: 3.4, radius: 2.92, y: -1.32 };
const FLOOR = -2.5;
const SLOTS = 14;
const SPEED = 0.2;
const GATE_ANGLE = 1.28;
/** Height the camera looks at. */
const VIEW_Y = -0.62;
/** Width, height, depth of each carton size. */
const SIZES = [
  [0.82, 0.6, 0.62],
  [0.62, 0.74, 0.6],
  [0.88, 0.44, 0.66],
  [0.66, 0.54, 0.56],
  [0.74, 0.68, 0.64],
];

const FLOOR_COLORS: Record<"dark" | "light", FloorColors> = {
  dark: { trace: "#1d6480", wire: "#c98f3d", pulse: "#ffe3a3" },
  light: { trace: "#cfd6cd", wire: "#d3a04c", pulse: "#c8102e" },
};

interface Parcel {
  mesh: Mesh;
  id: number;
  slot: number;
  height: number;
  /** Seconds since it was added; negative while it waits its turn to drop. */
  age: number;
  leaving: number;
  counted: boolean;
  lastAngle: number;
}

export interface ConveyorOptions {
  host: HTMLElement;
  /** Box that follows whatever is being tracked, and its text label. */
  tracker: HTMLElement;
  trackerLabel: HTMLElement;
  photoUrl: string;
  reduceMotion: boolean;
  onReady: () => void;
  onParcels: (state: { onBelt: number; full: boolean }) => void;
}

const steel = (color: string) => new MeshStandardMaterial({ color, roughness: 0.55 });

function mesh(
  geometry: ConstructorParameters<typeof Mesh>[0],
  material: ConstructorParameters<typeof Mesh>[1],
  parent: Object3D,
) {
  const m = new Mesh(geometry, material);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function createConveyorScene(options: ConveyorOptions) {
  const { host, tracker, trackerLabel, reduceMotion } = options;
  const speed = reduceMotion ? 0 : SPEED;
  const pointer = { x: 0, y: 0, inside: false, ndc: new Vector2(9, 9) };
  const parcels: Parcel[] = [];
  let nextId = 1;
  let phase = -0.08;
  let count = 0;
  let spin = reduceMotion ? 0 : -TURN;
  let spotlight: { parcel: Parcel; until: number } | null = null;
  let clock = 0;

  const { scene, camera, canvas, shadow, dispose } = createStage({
    host,
    floorY: FLOOR,
    shadowRadius: 9,
    fit: { halfWidth: 3.85, halfHeight: 2.95, depth: 1.6 },
    onFrame: frame,
  });

  const floor = createBoardFloor(FLOOR);
  scene.add(floor.group);

  // --- Medallion: the photo in a ring of the stole's woven border
  const coin = new Group();
  coin.position.y = 0.42;
  scene.add(coin);
  const photo = new TextureLoader().load(options.photoUrl, () => {
    options.onReady();
  });
  photo.colorSpace = SRGBColorSpace;
  photo.anisotropy = 8;
  const face = new Mesh(new CircleGeometry(1.52, 96), new MeshBasicMaterial({ map: photo }));
  face.position.z = 0.19;
  coin.add(face);

  const segments = 128;
  const ringGeometry = new RingGeometry(1.5, 1.84, segments, 1);
  const uv = ringGeometry.attributes.uv;
  for (let row = 0; row <= 1; row++)
    for (let i = 0; i <= segments; i++) uv.setXY(row * (segments + 1) + i, i / segments, row);
  for (const side of [1, -1]) {
    const ring = mesh(ringGeometry, new MeshStandardMaterial({ map: weaveTexture(56), roughness: 0.8 }), coin);
    ring.position.z = side * 0.2;
    ring.rotation.y = side === 1 ? 0 : Math.PI;
    ring.castShadow = false;
  }
  const rim = mesh(new CylinderGeometry(1.86, 1.86, 0.38, 128, 1, true), steel(COLORS.red), coin);
  rim.rotation.x = Math.PI / 2;
  for (const z of [0.19, -0.19]) {
    const edge = mesh(new TorusGeometry(1.86, 0.035, 12, 128), steel(COLORS.red), coin);
    edge.position.z = z;
  }
  const back = mesh(new CircleGeometry(1.86, 96), steel(COLORS.red), coin);
  back.rotation.y = Math.PI;
  back.position.z = -0.185;

  const pedestal = mesh(new CylinderGeometry(0.5, 0.78, 1.0, 48), steel(COLORS.steel), scene);
  pedestal.position.y = FLOOR + 0.5;

  // --- Circular conveyor
  const beltMap = beltTexture(120);
  const beltGeometry = new RingGeometry(BELT.inner, BELT.outer, 160, 1);
  const beltUv = beltGeometry.attributes.uv;
  for (let row = 0; row <= 1; row++)
    for (let i = 0; i <= 160; i++) beltUv.setXY(row * 161 + i, i / 160, row);
  const belt = mesh(beltGeometry, new MeshStandardMaterial({ map: beltMap, roughness: 0.9 }), scene);
  belt.rotation.x = -Math.PI / 2;
  belt.position.y = BELT.y;
  belt.castShadow = false;

  const rail = (inner: number, outer: number) =>
    mesh(
      new LatheGeometry(
        [
          [inner, -0.24], [outer, -0.24], [outer, 0.07], [inner, 0.07], [inner, -0.24],
        ].map(([r, y]) => new Vector2(r, y)),
        160,
      ),
      steel(COLORS.steel),
      scene,
    );
  rail(BELT.outer, BELT.outer + 0.1).position.y = BELT.y;
  rail(BELT.inner - 0.1, BELT.inner).position.y = BELT.y;
  for (let i = 0; i < 10; i++) {
    const a = ((i + 0.5) / 10) * TURN;
    const leg = mesh(new CylinderGeometry(0.055, 0.055, BELT.y - FLOOR - 0.2, 12), steel(COLORS.steel), scene);
    leg.position.set(Math.sin(a) * BELT.radius, (BELT.y + FLOOR - 0.2) / 2, Math.cos(a) * BELT.radius);
  }

  // --- Scanning gate with its counter
  const gate = new Group();
  gate.position.set(Math.sin(GATE_ANGLE) * BELT.radius, BELT.y, Math.cos(GATE_ANGLE) * BELT.radius);
  gate.rotation.y = GATE_ANGLE;
  scene.add(gate);
  for (const z of [-0.66, 0.66]) {
    const height = 1.3 + BELT.y - FLOOR;
    const post = mesh(new BoxGeometry(0.11, height, 0.11), steel(COLORS.red), gate);
    post.position.set(0, 1.3 - height / 2, z);
  }
  mesh(new BoxGeometry(0.17, 0.13, 1.5), steel(COLORS.red), gate).position.y = 1.3;
  const lens = mesh(new CylinderGeometry(0.09, 0.13, 0.2, 24), steel(COLORS.ink), gate);
  lens.position.y = 1.14;
  const display = counterDisplay();
  display.write(0);
  const sign = mesh(new BoxGeometry(1.3, 0.57, 0.08), steel(COLORS.ink), scene);
  sign.position.set(gate.position.x, BELT.y + 1.68, gate.position.z);
  const screen = new Mesh(
    new BoxGeometry(1.22, 0.53, 0.01),
    new MeshBasicMaterial({ map: display.texture }),
  );
  screen.position.z = 0.045;
  sign.add(screen);

  // --- Parcels
  const report = () => {
    const onBelt = parcels.filter((p) => !p.leaving).length;
    options.onParcels({ onBelt, full: parcels.length >= SLOTS });
  };

  const addAt = (slot: number, delay = 0) => {
    const id = nextId++;
    const [w, h, d] = SIZES[(id * 3) % SIZES.length];
    const m = mesh(
      new RoundedBoxGeometry(w, h, d, 2, 0.025),
      cartonMaterials(String(id).padStart(2, "0"), id % 3 === 0),
      scene,
    );
    const parcel: Parcel = {
      mesh: m, id, slot, height: h, age: reduceMotion ? 9 : -delay, leaving: 0, counted: false, lastAngle: 0,
    };
    m.userData.parcel = parcel;
    parcel.lastAngle = angleOf(parcel);
    parcels.push(parcel);
    return parcel;
  };

  function angleOf(parcel: Parcel) {
    return (((parcel.slot / SLOTS) * TURN + phase) % TURN + TURN) % TURN;
  }

  [0, 2, 3, 5, 7, 9, 10, 12].forEach((slot, i) => addAt(slot, 0.5 + i * 0.14));
  report();

  /** Drops a new parcel into the free slot nearest the front left of the belt. */
  const addParcel = () => {
    const taken = new Set(parcels.map((p) => p.slot));
    const free = Array.from({ length: SLOTS }, (_, slot) => slot).filter((slot) => !taken.has(slot));
    if (!free.length) return;
    const target = TURN - 0.55;
    const gap = (slot: number) => {
      const diff = Math.abs((((slot / SLOTS) * TURN + phase) % TURN) - target);
      return Math.min(diff, TURN - diff);
    };
    const parcel = addAt(free.sort((a, b) => gap(a) - gap(b))[0]);
    spotlight = { parcel, until: clock + 1.6 };
    report();
  };

  const removeParcel = (parcel: Parcel) => {
    if (parcel.leaving) return;
    parcel.leaving = 0.0001;
    report();
  };

  // --- Pointer: tilt, hover, click
  const raycaster = new Raycaster();
  const pick = () => {
    if (!pointer.inside) return null;
    raycaster.setFromCamera(pointer.ndc, camera);
    const hit = raycaster.intersectObjects([...parcels.map((p) => p.mesh), face, rim], false)[0];
    return hit ? hit.object : null;
  };
  const onMove = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    const r = canvas.getBoundingClientRect();
    pointer.inside = e.target === canvas;
    pointer.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
  };
  const onClick = (e: MouseEvent) => {
    onMove(e as PointerEvent);
    const hit = pick();
    const parcel = hit?.userData.parcel as Parcel | undefined;
    if (parcel) removeParcel(parcel);
    else if (hit && !reduceMotion) spin -= TURN;
    if (e instanceof PointerEvent && e.pointerType !== "mouse") pointer.inside = false;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("click", onClick);

  // --- Tracking box, drawn in HTML so its label stays sharp
  const bounds = new Box3();
  const corner = new Vector3();
  const shown = { x: 0, y: 0, w: 0, h: 0, ready: false };
  let labelText = "";
  const track = (target: Object3D, text: string, dt: number) => {
    bounds.setFromObject(target);
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (let i = 0; i < 8; i++) {
      corner
        .set(
          i & 1 ? bounds.max.x : bounds.min.x,
          i & 2 ? bounds.max.y : bounds.min.y,
          i & 4 ? bounds.max.z : bounds.min.z,
        )
        .project(camera);
      left = Math.min(left, corner.x);
      right = Math.max(right, corner.x);
      top = Math.min(top, -corner.y);
      bottom = Math.max(bottom, -corner.y);
    }
    const W = host.clientWidth / 2;
    const H = host.clientHeight / 2;
    const next = { x: (left + 1) * W, y: (top + 1) * H, w: (right - left) * W, h: (bottom - top) * H };
    const ease = shown.ready && !reduceMotion ? 1 - Math.exp(-dt * 11) : 1;
    shown.x += (next.x - shown.x) * ease;
    shown.y += (next.y - shown.y) * ease;
    shown.w += (next.w - shown.w) * ease;
    shown.h += (next.h - shown.h) * ease;
    shown.ready = true;
    tracker.style.transform = `translate(${shown.x}px, ${shown.y}px)`;
    tracker.style.width = `${shown.w}px`;
    tracker.style.height = `${shown.h}px`;
    tracker.style.opacity = "1";
    if (text !== labelText) trackerLabel.textContent = labelText = text;
    // On the right half the label lines up with the box's right edge, so it
    // grows inwards and never leaves the screen.
    const inwards = shown.x + shown.w / 2 > W ? shown.w - trackerLabel.offsetWidth : 0;
    trackerLabel.style.transform = `translateX(${inwards}px)`;
  };

  /** Behind the medallion, where a tracking box would land on the photo. */
  const isHidden = ({ mesh: { position } }: Parcel) => position.z < 0 && Math.abs(position.x) < 2.3;

  function frame(dt: number, distance: number) {
    clock += dt;
    if (!reduceMotion) floor.update(dt);
    phase = (phase + speed * dt) % TURN;
    beltMap.offset.x -= (speed * dt * beltMap.repeat.x) / TURN;

    for (let i = parcels.length - 1; i >= 0; i--) {
      const p = parcels[i];
      p.age += dt;
      const angle = angleOf(p);
      let y = BELT.y + p.height / 2;
      if (p.age < 0) y = 50;
      else if (p.age < 0.9) y += 4.2 * (1 - bounceOut(p.age / 0.9));
      if (p.leaving) {
        p.leaving += dt;
        y += p.leaving * p.leaving * 14;
        p.mesh.rotation.z = p.leaving * 1.6;
      }
      p.mesh.position.set(Math.sin(angle) * BELT.radius, y, Math.cos(angle) * BELT.radius);
      p.mesh.rotation.y = angle;

      // Each parcel counts once, however many laps it does.
      const passed = p.lastAngle < GATE_ANGLE && angle >= GATE_ANGLE && angle - p.lastAngle < 1;
      if (passed && !p.counted && p.age > 0.9 && !p.leaving) {
        p.counted = true;
        display.write(++count);
        spotlight = { parcel: p, until: clock + 1.5 };
      }
      p.lastAngle = angle;

      if (p.leaving > 0.8) {
        scene.remove(p.mesh);
        disposeTree(p.mesh);
        parcels.splice(i, 1);
        report();
      }
    }

    spin = Math.abs(spin) < 0.001 ? 0 : spin * Math.exp(-dt * 2.6);
    const follow = reduceMotion ? 0 : 1;
    const ease = 1 - Math.exp(-dt * 5);
    coin.rotation.y += (pointer.x * 0.42 * follow + spin - coin.rotation.y) * (spin ? 1 : ease);
    coin.rotation.x += (pointer.y * 0.14 * follow - coin.rotation.x) * ease;

    const azimuth = pointer.x * 0.07 * follow;
    camera.position.x += (Math.sin(azimuth) * distance - camera.position.x) * (camera.position.z ? ease : 1);
    camera.position.y = VIEW_Y + Math.sin(0.3) * distance;
    camera.position.z = Math.cos(0.3) * distance;
    camera.lookAt(0, VIEW_Y, 0);
    camera.updateMatrixWorld();

    const hit = pick();
    const hovered = hit?.userData.parcel as Parcel | undefined;
    canvas.style.cursor = hit ? "pointer" : "";
    const lit =
      spotlight && clock < spotlight.until && !spotlight.parcel.leaving && !isHidden(spotlight.parcel)
        ? spotlight.parcel
        : null;
    const parcel = hovered ?? (hit ? null : lit);
    if (parcel && parcel.age > 0) {
      const name = `Package ${String(parcel.id).padStart(2, "0")}`;
      track(parcel.mesh, parcel.counted ? `${name}, counted` : name, dt);
    } else if (shown.ready) {
      shown.ready = false;
      tracker.style.opacity = "0";
    }
  }

  return {
    addParcel,
    setTheme(theme: "dark" | "light") {
      floor.setColors(FLOOR_COLORS[theme]);
      shadow.opacity = theme === "dark" ? 0.36 : 0.2;
    },
    dispose() {
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("click", onClick);
      tracker.style.opacity = "0";
      dispose();
    },
  };
}

function bounceOut(t: number) {
  if (t < 0.55) return (t / 0.55) ** 2;
  if (t < 0.82) return 1 - 0.09 * (1 - ((t - 0.685) / 0.135) ** 2);
  return 1 - 0.02 * (1 - ((t - 0.91) / 0.09) ** 2);
}
