// Single shared WebGL renderer (#gl) running on gsap.ticker.
// Drives:
//   1. Fullscreen background sky shader (setBackground)
//   2. DOM-synced planes ([data-gl] / [data-gl="procedural"])
//   3. 3D Geodesic Meridian Sphere + Triple Triskele Orbital Rings inside [data-gl-globe]
import {
  Renderer,
  Camera,
  Transform,
  Plane,
  Program,
  Mesh,
  Texture,
  Vec2,
  Vec3,
  Triangle,
  Sphere,
  Torus,
} from "ogl";
import { gsap } from "gsap";
import {
  vertex,
  imageFragment,
  proceduralFragment,
  globeVertex,
  globeFragment,
} from "./shaders";
import { scrollState } from "../scroll";
import { prefersReducedMotion } from "../env";

type Item = {
  el: HTMLElement;
  mesh: Mesh;
  program: Program;
  hover: { v: number };
  revealed: boolean;
  scrub: boolean;
  io?: IntersectionObserver;
  off: () => void;
};

let renderer: Renderer | null = null;
let orthoCamera: Camera;
let perspCamera: Camera;
let planeScene: Transform;
let planeGeo: Plane;
const items: Item[] = [];
const textures = new Map<string, Texture>();

let vw = 0;
let vh = 0;
let elapsedTime = 0;
let velocity = 0;

let bg: { scene: Transform; program: Program } | null = null;
const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

// 3D Geodesic Meridian Globe + Triskele Rings tracked to [data-gl-globe]
let globeHost: HTMLElement | null = null;
let globeScene: Transform | null = null;
let globeGroup: Transform | null = null;
let ringMeshes: Mesh[] = [];
let globeSphereMesh: Mesh | null = null;
let globePrograms: Program[] = [];

const hexToVec3 = (h: string): Vec3 => {
  const n = parseInt(h.replace("#", ""), 16);
  return new Vec3(
    ((n >> 16) & 255) / 255,
    ((n >> 8) & 255) / 255,
    (n & 255) / 255
  );
};

export function glSupported(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl"));
  } catch {
    return false;
  }
}

export function initGL() {
  if (renderer || !glSupported()) return;
  renderer = new Renderer({
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
  });

  const gl = renderer.gl;
  gl.canvas.classList.add("gl-canvas");
  gl.canvas.setAttribute("aria-hidden", "true");
  (document.getElementById("gl") || document.body).appendChild(gl.canvas);

  orthoCamera = new Camera(gl, { near: -10, far: 10 });
  orthoCamera.position.z = 1;

  perspCamera = new Camera(gl, {
    fov: 38,
    aspect: window.innerWidth / Math.max(window.innerHeight, 1),
    near: 0.1,
    far: 30,
  });
  perspCamera.position.set(0, 0, 5.2);

  planeScene = new Transform();
  planeGeo = new Plane(gl, { widthSegments: 24, heightSegments: 24 });

  buildGlobeScene();

  document.documentElement.classList.add("gl-on");
  resize();

  window.addEventListener("resize", resize);
  window.addEventListener(
    "pointermove",
    (e) => {
      if (vw > 0 && vh > 0) {
        mouse.tx = e.clientX / vw;
        mouse.ty = 1 - e.clientY / vh;
      }
    },
    { passive: true }
  );

  gsap.ticker.add(render);
}

function buildGlobeScene() {
  if (!renderer) return;
  const gl = renderer.gl;

  globeScene = new Transform();
  globeGroup = new Transform();
  globeGroup.setParent(globeScene);

  const obsidianSmoke = hexToVec3("#141B0C");
  const sageBase = hexToVec3("#636B33");
  const brassAccent = hexToVec3("#D6A94F");

  const sphereProgram = new Program(gl, {
    vertex: globeVertex,
    fragment: globeFragment,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    cullFace: false,
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: obsidianSmoke },
      uAccentColor: { value: brassAccent },
      uIsRing: { value: 0 },
    },
  });

  globeSphereMesh = new Mesh(gl, {
    geometry: new Sphere(gl, {
      radius: 1.0,
      widthSegments: 48,
      heightSegments: 36,
    }),
    program: sphereProgram,
  });
  globeSphereMesh.setParent(globeGroup);

  const ringAngles: [number, number, number, number][] = [
    [1.28, 0.35, 0.2, 0.0],
    [1.42, -0.58, 0.95, 2.094],
    [1.56, 0.88, -0.75, 4.188],
  ];

  ringMeshes = ringAngles.map(([radius, rx, ry, rz]) => {
    const ringProg = new Program(gl, {
      vertex: globeVertex,
      fragment: globeFragment,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: sageBase },
        uAccentColor: { value: brassAccent },
        uIsRing: { value: 1 },
      },
    });
    globePrograms.push(ringProg);

    const mesh = new Mesh(gl, {
      geometry: new Torus(gl, {
        radius,
        tube: 0.011,
        radialSegments: 8,
        tubularSegments: 64,
      }),
      program: ringProg,
    });
    mesh.rotation.set(rx, ry, rz);
    mesh.setParent(globeGroup!);
    return mesh;
  });

  globePrograms.push(sphereProgram);
}

export function setBackground(
  fragment: string,
  uniforms: Record<string, { value: unknown }> = {}
) {
  if (!renderer) return null;
  clearBackground();
  const gl = renderer.gl;
  const program = new Program(gl, {
    vertex: `
      attribute vec2 uv;
      attribute vec2 position;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `,
    fragment,
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new Vec2(vw, vh) },
      uScroll: { value: 0 },
      uScrollY: { value: 0 },
      uVelocity: { value: 0 },
      uMouse: { value: new Vec2(0.5, 0.5) },
      ...uniforms,
    },
    depthTest: false,
    depthWrite: false,
  });

  const scene = new Transform();
  new Mesh(gl, { geometry: new Triangle(gl), program }).setParent(scene);
  bg = { scene, program };
  return program;
}

export function clearBackground() {
  bg = null;
}

function resize() {
  if (!renderer) return;
  vw = window.innerWidth;
  vh = window.innerHeight;
  renderer.setSize(vw, vh);
  orthoCamera.orthographic({
    left: -vw / 2,
    right: vw / 2,
    top: vh / 2,
    bottom: -vh / 2,
    near: -10,
    far: 10,
  });
  perspCamera.perspective({
    fov: 38,
    aspect: vw / Math.max(vh, 1),
    near: 0.1,
    far: 30,
  });
}

function loadTexture(img: HTMLImageElement, program: Program) {
  const src = img.currentSrc || img.src;
  const gl = renderer!.gl;
  let tex = textures.get(src);

  const apply = (t: Texture) => {
    program.uniforms.tMap.value = t;
    const im = t.image as HTMLImageElement;
    program.uniforms.uImage.value.set(
      im.naturalWidth || 1,
      im.naturalHeight || 1
    );
  };

  if (tex) return apply(tex);

  tex = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR });
  textures.set(src, tex);
  const im = new Image();
  im.crossOrigin = "anonymous";
  im.decoding = "async";
  im.onload = () => {
    tex!.image = im;
    apply(tex!);
  };
  im.src = src;
}

function addPlane(el: HTMLElement) {
  if (!renderer) return;
  const gl = renderer.gl;
  const procedural = el.dataset.gl === "procedural";
  const uniforms: Record<string, { value: unknown }> = {
    uPlane: { value: new Vec2(1, 1) },
    uTime: { value: 0 },
    uHover: { value: 0 },
    uVelocity: { value: 0 },
    uReveal: { value: el.hasAttribute("data-gl-instant") ? 1 : 0 },
    uMouse: { value: new Vec2(0.5, 0.5) },
  };

  if (procedural) {
    const [c1, c2, c3] = (el.dataset.colors || "#11160B,#636B33,#D6A94F")
      .split(",")
      .map((s) => hexToVec3(s.trim()));
    Object.assign(uniforms, {
      uC1: { value: c1 },
      uC2: { value: c2 },
      uC3: { value: c3 },
      uSeed: { value: parseFloat(el.dataset.seed || "1") },
    });
  } else {
    const blank = new Texture(gl, {
      image: new Uint8Array([0, 0, 0, 0]),
      width: 1,
      height: 1,
    });
    Object.assign(uniforms, {
      tMap: { value: blank },
      uImage: { value: new Vec2(1, 1) },
    });
  }

  const program = new Program(gl, {
    vertex,
    fragment: procedural ? proceduralFragment : imageFragment,
    uniforms,
    transparent: true,
  });

  const mesh = new Mesh(gl, { geometry: planeGeo, program });
  mesh.setParent(planeScene);

  const img = el.querySelector("img");
  if (img && !procedural) {
    if (img.complete && img.naturalWidth) loadTexture(img, program);
    else
      img.addEventListener("load", () => loadTexture(img, program), {
        once: true,
      });
  }

  const hover = { v: 0 };
  const enter = () => gsap.to(hover, { v: 1, duration: 0.75, ease: "expo.out" });
  const leave = () => gsap.to(hover, { v: 0, duration: 0.75, ease: "expo.out" });
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      program.uniforms.uMouse.value.set(
        (e.clientX - r.left) / r.width,
        1 - (e.clientY - r.top) / r.height
      );
    }
  };

  el.addEventListener("pointerenter", enter);
  el.addEventListener("pointerleave", leave);
  el.addEventListener("pointermove", move);

  const scrub = el.hasAttribute("data-gl-scrub");
  const item: Item = {
    el,
    mesh,
    program,
    hover,
    revealed: false,
    scrub,
    off: () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointermove", move);
    },
  };

  if (!el.hasAttribute("data-gl-instant") && !scrub) {
    item.io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !item.revealed) {
          item.revealed = true;
          gsap.to(program.uniforms.uReveal, {
            value: 1,
            duration: parseFloat(el.dataset.glDuration || "1.4"),
            ease: "expo.out",
            delay: parseFloat(el.dataset.delay || "0"),
          });
          item.io?.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    item.io.observe(el);
  }

  items.push(item);
}

export function mountGL(root: ParentNode = document) {
  if (!renderer) return;
  root.querySelectorAll<HTMLElement>("[data-gl]").forEach(addPlane);
  globeHost = root.querySelector<HTMLElement>("[data-gl-globe]");
}

export function unmountGL() {
  while (items.length) {
    const it = items.pop()!;
    it.off();
    it.io?.disconnect();
    it.mesh.setParent(null);
    it.program.remove?.();
  }
  globeHost = null;
}

export function hideGL(duration = 0.5) {
  return gsap.to(
    items.map((i) => i.program.uniforms.uReveal),
    { value: 0, duration, ease: "expo.in" }
  );
}

function render(t: number) {
  if (!renderer || document.hidden) return;
  elapsedTime = t;
  const s = scrollState();
  const targetVel = Math.max(-40, Math.min(40, s.velocity));
  velocity += (targetVel - velocity) * 0.12;

  mouse.x += (mouse.tx - mouse.x) * 0.08;
  mouse.y += (mouse.ty - mouse.y) * 0.08;

  let hasCleared = false;

  // 1. Background fullscreen layer
  if (bg) {
    const u = bg.program.uniforms;
    u.uTime.value = elapsedTime;
    u.uResolution.value.set(vw, vh);
    u.uScroll.value = s.progress;
    u.uScrollY.value = s.y;
    u.uVelocity.value = velocity;
    u.uMouse.value.set(mouse.x, mouse.y);
    renderer.render({ scene: bg.scene, camera: orthoCamera, clear: true });
    hasCleared = true;
  }

  // 2. 3D Geodesic Meridian Sphere + Orbital Triskele Rings inside [data-gl-globe]
  if (globeHost && globeScene && globeGroup && vh > 0) {
    const r = globeHost.getBoundingClientRect();
    const visible = r.bottom > -80 && r.top < vh + 80 && r.width > 0;
    if (visible) {
      const visibleH = 2 * Math.tan((38 * Math.PI) / 360) * perspCamera.position.z;
      const visibleW = visibleH * (vw / vh);

      const cx = ((r.left + r.width / 2) / vw - 0.5) * visibleW;
      const cy = (0.5 - (r.top + r.height / 2) / vh) * visibleH;
      const scale = (Math.min(r.width, r.height) / vh) * (visibleH / 3.35);

      globeGroup.position.set(cx, cy, 0);
      globeGroup.scale.set(scale, scale, scale);

      // Idle continuous rotation + pointer 3D parallax + scroll tilt
      const pointerYaw = (mouse.x - 0.5) * 0.55;
      const pointerPitch = (0.5 - mouse.y) * 0.4;
      globeGroup.rotation.set(
        0.22 + pointerPitch + s.progress * 0.85,
        elapsedTime * 0.16 + pointerYaw + s.progress * 1.4,
        0.08 * Math.sin(elapsedTime * 0.25)
      );

      ringMeshes.forEach((ring, idx) => {
        ring.rotation.z += 0.0022 * (idx % 2 === 0 ? 1 : -0.8);
      });

      globePrograms.forEach((prog) => {
        prog.uniforms.uTime.value = elapsedTime;
      });

      renderer.gl.clear(renderer.gl.DEPTH_BUFFER_BIT);
      renderer.render({
        scene: globeScene,
        camera: perspCamera,
        clear: !hasCleared,
      });
      hasCleared = true;
    }
  }

  // 3. DOM-synced 2D WebGL planes
  let visiblePlanes = 0;
  for (const it of items) {
    const r = it.el.getBoundingClientRect();
    const onScreen = r.bottom > -100 && r.top < vh + 100 && r.width > 0;
    it.mesh.visible = onScreen;
    if (!onScreen) continue;
    visiblePlanes++;

    it.mesh.scale.set(r.width, r.height, 1);
    it.mesh.position.set(
      r.left + r.width / 2 - vw / 2,
      vh / 2 - (r.top + r.height / 2),
      0
    );

    const u = it.program.uniforms;
    u.uPlane.value.set(r.width, r.height);
    u.uTime.value = elapsedTime;
    u.uHover.value = it.hover.v;
    u.uVelocity.value = velocity * 0.05;
    if (u.uSeed) {
      const targetSeed = parseFloat(it.el.dataset.seed || "1");
      u.uSeed.value += (targetSeed - u.uSeed.value) * 0.08;
    }
    if (it.scrub) {
      u.uReveal.value = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
    }
  }

  if (visiblePlanes > 0 || !hasCleared) {
    renderer.render({
      scene: planeScene,
      camera: orthoCamera,
      clear: !hasCleared,
    });
  }
}
