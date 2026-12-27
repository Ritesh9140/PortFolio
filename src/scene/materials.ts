import {
  CanvasTexture,
  MeshStandardMaterial,
  Object3D,
  RepeatWrapping,
  SRGBColorSpace,
  type Material,
  type Mesh,
  type Texture,
} from "three";

export const COLORS = {
  kraft: "#cf9f6b",
  kraftDark: "#b98a55",
  red: "#c8102e",
  ink: "#15181b",
  paper: "#fdfcf9",
  steel: "#f4f1ea",
  rubber: "#2b2f33",
};

const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';

function canvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  draw(ctx);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function kraft(ctx: CanvasRenderingContext2D, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 256);
  // Faint corrugation lines
  ctx.fillStyle = "rgb(80 45 10 / 0.05)";
  for (let y = 0; y < 256; y += 8) ctx.fillRect(0, y, 256, 3);
}

function sideTexture(color: string) {
  return canvasTexture(256, 256, (ctx) => {
    kraft(ctx, color);
    ctx.fillStyle = COLORS.red;
    ctx.fillRect(104, 0, 48, 58);
  });
}

function topTexture(color: string) {
  return canvasTexture(256, 256, (ctx) => {
    kraft(ctx, color);
    ctx.fillStyle = COLORS.red;
    ctx.fillRect(104, 0, 48, 256);
    ctx.fillStyle = "rgb(255 255 255 / 0.18)";
    ctx.fillRect(110, 0, 5, 256);
  });
}

function labelTexture(color: string, text: string) {
  return canvasTexture(256, 256, (ctx) => {
    kraft(ctx, color);
    ctx.fillStyle = COLORS.red;
    ctx.fillRect(104, 0, 48, 40);
    ctx.fillStyle = COLORS.paper;
    ctx.fillRect(34, 78, 188, 140);
    ctx.fillStyle = COLORS.ink;
    ctx.font = `700 104px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 138);
    for (let i = 0, x = 50; x < 206; i++) {
      const bar = [3, 6, 2, 5, 3, 8][i % 6];
      ctx.fillRect(x, 190, bar, 18);
      x += bar + [4, 3, 6, 3][i % 4];
    }
  });
}

const cardboard = (map: Texture) => new MeshStandardMaterial({ map, roughness: 0.92 });

/** Six faces in three's box order: +x, -x, +y, -y, +z, -z. */
export function cartonMaterials(text: string, dark: boolean) {
  const color = dark ? COLORS.kraftDark : COLORS.kraft;
  const side = cardboard(sideTexture(color));
  const top = cardboard(topTexture(color));
  const label = cardboard(labelTexture(color, text));
  return [side, side, top, side, label, label];
}

export function plainCartonMaterials() {
  const side = cardboard(sideTexture(COLORS.kraft));
  const top = cardboard(topTexture(COLORS.kraft));
  return [side, side, top, side, side, side];
}

/** The stole's woven border, tiling along x. */
export function weaveTexture(repeat: number) {
  const texture = canvasTexture(96, 176, (ctx) => {
    ctx.scale(4, 4);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 24, 44);
    ctx.fillStyle = COLORS.red;
    ctx.fillRect(0, 0, 24, 6);
    ctx.fillRect(0, 38, 24, 6);
    ctx.fillStyle = COLORS.ink;
    for (const [x, y, w, h] of [
      [3, 9, 7, 5], [14, 9, 7, 5], [3, 30, 7, 5], [14, 30, 7, 5],
      [0, 17, 3, 10], [21, 17, 3, 10], [6, 20, 12, 4], [10, 17, 4, 10],
    ]) ctx.fillRect(x, y, w, h);
  });
  texture.wrapS = RepeatWrapping;
  texture.repeat.set(repeat, 1);
  return texture;
}

export function beltTexture(repeat: number) {
  const texture = canvasTexture(64, 64, (ctx) => {
    ctx.fillStyle = COLORS.rubber;
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = "#474d52";
    ctx.fillRect(0, 0, 5, 64);
  });
  texture.wrapS = RepeatWrapping;
  texture.repeat.set(repeat, 1);
  return texture;
}

/** The counter on the scanning gate. Call `write` to change what it shows. */
export function counterDisplay() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 224;
  const ctx = canvas.getContext("2d")!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  const write = (count: number) => {
    ctx.fillStyle = COLORS.ink;
    ctx.fillRect(0, 0, 512, 224);
    ctx.fillStyle = COLORS.paper;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = `700 190px ${FONT}`;
    const number = String(count);
    ctx.fillText(number, 34, 122);
    const width = ctx.measureText(number).width;
    ctx.font = `600 74px ${FONT}`;
    ctx.fillText("counted", 34 + width + 24, 146);
    texture.needsUpdate = true;
  };
  return { texture, write };
}

/** Frees the GPU memory of everything under `root`. */
export function disposeTree(root: Object3D) {
  root.traverse((node) => {
    const mesh = node as Mesh;
    mesh.geometry?.dispose();
    const materials = ([] as Material[]).concat(mesh.material ?? []);
    materials.forEach((material) => {
      (material as MeshStandardMaterial).map?.dispose();
      material.dispose();
    });
  });
}
