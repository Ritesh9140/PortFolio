import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  WebGLRenderer,
} from "three";
import { disposeTree } from "@/scene/materials";

export interface StageOptions {
  host: HTMLElement;
  floorY: number;
  /** Half-width of the shadow-casting area. */
  shadowRadius: number;
  /** Half-extents and distance offset the camera must keep in view. */
  fit: { halfWidth: number; halfHeight: number; depth: number };
  onFrame: (dt: number, distance: number) => void;
}

/**
 * Shared set-up for both scenes: transparent renderer, daylight from the upper
 * left, a floor that only shows shadows, and a loop that sleeps off screen.
 */
export function createStage({ host, floorY, shadowRadius, fit, onFrame }: StageOptions) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y";
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 80);

  scene.add(new HemisphereLight("#ffffff", "#d9c4a8", 1.55));
  const sun = new DirectionalLight("#fff6e8", 2.3);
  sun.position.set(-5, 9, 6.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, {
    left: -shadowRadius,
    right: shadowRadius,
    top: shadowRadius,
    bottom: -shadowRadius,
    far: 30,
  });
  scene.add(sun);

  const shadow = new ShadowMaterial({ opacity: 0.3 });
  const floor = new Mesh(new PlaneGeometry(60, 60), shadow);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = floorY;
  floor.receiveShadow = true;
  scene.add(floor);

  let distance = 10;
  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 700 ? 1.75 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    distance = Math.max(fit.halfHeight / tan, fit.halfWidth / (tan * camera.aspect)) + fit.depth;
    camera.updateProjectionMatrix();
  };
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(host);
  resize();

  let request = 0;
  let last = 0;
  const loop = (now: number) => {
    request = requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    onFrame(dt, distance);
    renderer.render(scene, camera);
  };
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(request);
    if (entry.isIntersecting) {
      last = performance.now();
      request = requestAnimationFrame(loop);
    }
  });
  visibility.observe(host);

  return {
    scene,
    camera,
    canvas,
    shadow,
    dispose() {
      cancelAnimationFrame(request);
      visibility.disconnect();
      sizeObserver.disconnect();
      disposeTree(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
