"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  Sparkles,
} from "@react-three/drei";

/**
 * DeviceStage
 * =================================================================
 * The hero's WebGL scene: a MacBook-class laptop and a phone, both built
 * procedurally (no model downloads) and both showing a client's live site.
 * The screens are a custom shader that scrolls a tall full-page screenshot
 * the way a person would — a flick, a pause, a flick — and cross-fades when
 * the active project changes.
 *
 * Lighting is a local Lightformer environment, so nothing is fetched from a
 * CDN and the first frame is not blocked on an HDR.
 */

export type StageProject = {
  desktopSrc: string;
  mobileSrc: string;
};

type Props = {
  projects: readonly StageProject[];
  active: number;
  /** Stop rendering while the hero is off screen. */
  paused?: boolean;
  onReady?: () => void;
};

/* ------------------------------------------------------------------ */
/*  Geometry helpers                                                   */
/* ------------------------------------------------------------------ */

function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** A slab with rounded corners and softly bevelled edges, centred on z. */
function slabGeometry(w: number, h: number, depth: number, r: number) {
  const bevel = Math.min(depth * 0.3, 0.014);
  const geo = new THREE.ExtrudeGeometry(roundedRectShape(w, h, r), {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 20,
  });
  geo.translate(0, 0, -(depth - bevel * 2) / 2);
  return geo;
}

/* ------------------------------------------------------------------ */
/*  Screen shader                                                      */
/* ------------------------------------------------------------------ */

const SCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SCREEN_FRAG = /* glsl */ `
  uniform sampler2D mapA;
  uniform sampler2D mapB;
  uniform float hasA;
  uniform float hasB;
  uniform float mixAB;
  uniform float scrollA;
  uniform float scrollB;
  uniform float win;      // fraction of the texture height visible at once
  uniform float aspect;   // screen width / height
  uniform float radius;   // corner radius, in units of screen height
  uniform float power;    // 0 = screen off, 1 = on
  varying vec2 vUv;

  vec3 page(sampler2D m, float s) {
    float top = s * (1.0 - win);
    vec2 uv = vec2(vUv.x, 1.0 - top - (1.0 - vUv.y) * win);
    return texture2D(m, uv).rgb;
  }

  void main() {
    vec3 off = vec3(0.012, 0.011, 0.010);
    vec3 a = mix(off, page(mapA, scrollA), hasA);
    vec3 b = mix(off, page(mapB, scrollB), hasB);
    vec3 col = mix(a, b, mixAB);
    col = mix(off, col, power);

    // soft diagonal glass sheen
    float band = smoothstep(0.55, 1.25, vUv.x * 0.8 + vUv.y);
    col += vec3(1.0, 0.96, 0.9) * band * 0.035;

    // rounded corners
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    vec2 hs = vec2(aspect, 1.0) * 0.5;
    vec2 q = abs(p) - hs + radius;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float alpha = 1.0 - smoothstep(-0.003, 0.003, d);

    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

/** Scroll like a person: flick down a screenful, read, flick again. */
function humanScroll(t: number) {
  const STEP = 2.1;
  const STEPS = 5;
  const i = Math.floor(t / STEP);
  const f = Math.min(1, (t / STEP - i) / 0.42);
  const eased = f * f * (3 - 2 * f);
  return Math.min(1, (i + eased) / STEPS);
}

type ScreenProps = {
  textures: (THREE.Texture | null)[];
  active: number;
  width: number;
  height: number;
  win: number;
  radius: number;
  power: React.RefObject<number>;
};

function Screen({
  textures,
  active,
  width,
  height,
  win,
  radius,
  power,
}: ScreenProps) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const state = useRef({ a: active, b: active, mix: 0, tA: 0, tB: 0 });

  const uniforms = useMemo(
    () => ({
      mapA: { value: null as THREE.Texture | null },
      mapB: { value: null as THREE.Texture | null },
      hasA: { value: 0 },
      hasB: { value: 0 },
      mixAB: { value: 0 },
      scrollA: { value: 0 },
      scrollB: { value: 0 },
      win: { value: win },
      aspect: { value: width / height },
      radius: { value: radius },
      power: { value: 0 },
    }),
    [win, width, height, radius]
  );

  useEffect(() => {
    const s = state.current;
    if (active === s.b) return;
    // If a fade is mid-flight, snap it so the new one starts clean.
    if (s.mix > 0) {
      s.a = s.b;
      s.tA = s.tB;
    }
    s.b = active;
    s.tB = 0;
    s.mix = 0.0001;
  }, [active]);

  useFrame((_, dt) => {
    const m = mat.current;
    if (!m) return;
    const s = state.current;
    const d = Math.min(dt, 0.05);
    s.tA += d;
    s.tB += d;
    if (s.mix > 0) {
      s.mix = Math.min(1, s.mix + d / 0.8);
      if (s.mix >= 1) {
        s.a = s.b;
        s.tA = s.tB;
        s.mix = 0;
      }
    }
    const u = m.uniforms;
    const ta = textures[s.a];
    const tb = textures[s.b];
    u.mapA.value = ta;
    u.mapB.value = tb;
    u.hasA.value = ta ? 1 : 0;
    u.hasB.value = tb ? 1 : 0;
    const k = s.mix;
    u.mixAB.value = k * k * (3 - 2 * k);
    u.scrollA.value = humanScroll(s.tA);
    u.scrollB.value = humanScroll(s.tB);
    u.power.value = power.current;
  });

  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <shaderMaterial
        ref={mat}
        vertexShader={SCREEN_VERT}
        fragmentShader={SCREEN_FRAG}
        uniforms={uniforms}
        transparent
        toneMapped={false}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Texture loading                                                    */
/* ------------------------------------------------------------------ */

function useScreenTextures(urls: readonly string[], onFirst?: () => void) {
  const gl = useThree((s) => s.gl);
  const [textures, setTextures] = useState<(THREE.Texture | null)[]>(() =>
    urls.map(() => null)
  );
  const firstRef = useRef(onFirst);
  useEffect(() => {
    firstRef.current = onFirst;
  }, [onFirst]);

  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();
    const made: THREE.Texture[] = [];
    const maxAniso = gl.capabilities.getMaxAnisotropy();

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        loader.load(
          urls[i],
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = Math.min(8, maxAniso);
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.generateMipmaps = true;
            made.push(tex);
            if (alive) {
              setTextures((prev) => {
                const next = prev.slice();
                next[i] = tex;
                return next;
              });
            }
            resolve();
          },
          undefined,
          () => resolve()
        );
      });

    // First project first, so the screens light up fast; the rest trail in.
    (async () => {
      await load(0);
      if (alive) firstRef.current?.();
      for (let i = 1; i < urls.length; i++) {
        if (!alive) return;
        await load(i);
      }
    })();

    return () => {
      alive = false;
      made.forEach((t) => t.dispose());
    };
  }, [urls, gl]);

  return textures;
}

/* ------------------------------------------------------------------ */
/*  Materials                                                          */
/* ------------------------------------------------------------------ */

const ALU = { color: "#a9abb0", metalness: 0.92, roughness: 0.36 } as const;
const ALU_DARK = { color: "#4a4b50", metalness: 0.9, roughness: 0.4 } as const;
const TITANIUM = { color: "#b5aea2", metalness: 0.92, roughness: 0.3 } as const;
const GLASS_BLACK = {
  color: "#050505",
  metalness: 0.6,
  roughness: 0.18,
} as const;

/* ------------------------------------------------------------------ */
/*  Laptop                                                             */
/* ------------------------------------------------------------------ */

const LAP_W = 3.3;
const LAP_D = 2.25;
const BASE_H = 0.085;
const LID_H = 2.16;
const LID_T = 0.05;
const SCREEN_W = 3.1;
const SCREEN_H = SCREEN_W / 1.6;
const LID_OPEN = -0.3;

function Keyboard() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const COLS = 14;
  const ROWS = 5;
  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const pitchX = 0.205;
    const pitchZ = 0.2;
    let n = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        m.setPosition(
          (c - (COLS - 1) / 2) * pitchX,
          0,
          (r - (ROWS - 1) / 2) * pitchZ
        );
        mesh.setMatrixAt(n++, m);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group position={[0, BASE_H + 0.001, -0.38]}>
      {/* key well */}
      <mesh rotation-x={-Math.PI / 2}>
        <planeGeometry args={[2.95, 1.06]} />
        <meshStandardMaterial color="#0b0b0c" roughness={0.7} metalness={0.2} />
      </mesh>
      <instancedMesh
        ref={ref}
        args={[undefined, undefined, COLS * ROWS]}
        position={[0, 0.008, 0]}
      >
        <boxGeometry args={[0.175, 0.016, 0.165]} />
        <meshStandardMaterial color="#17171a" roughness={0.55} metalness={0.1} />
      </instancedMesh>
    </group>
  );
}

function Laptop({
  textures,
  active,
  lid,
  power,
}: {
  textures: (THREE.Texture | null)[];
  active: number;
  lid: React.RefObject<number>;
  power: React.RefObject<number>;
}) {
  const hinge = useRef<THREE.Group>(null);
  const glow = useRef<THREE.PointLight>(null);
  const base = useMemo(() => slabGeometry(LAP_W, LAP_D, BASE_H, 0.14), []);
  const lidGeo = useMemo(() => slabGeometry(LAP_W, LID_H, LID_T, 0.12), []);
  const pad = useMemo(() => roundedRectShape(1.25, 0.74, 0.05), []);
  const bezel = useMemo(() => roundedRectShape(LAP_W - 0.05, LID_H - 0.05, 0.1), []);

  useFrame(() => {
    if (hinge.current) hinge.current.rotation.x = lid.current;
    if (glow.current) glow.current.intensity = 2.2 * power.current;
  });

  return (
    <group>
      {/* base */}
      <mesh geometry={base} rotation-x={-Math.PI / 2} position-y={BASE_H / 2}>
        <meshStandardMaterial {...ALU} />
      </mesh>
      <Keyboard />
      {/* trackpad */}
      <mesh rotation-x={-Math.PI / 2} position={[0, BASE_H + 0.0015, 0.66]}>
        <shapeGeometry args={[pad]} />
        <meshStandardMaterial color="#7f8186" metalness={1} roughness={0.22} />
      </mesh>
      {/* hinge bar */}
      <mesh position={[0, BASE_H + 0.012, -LAP_D / 2 + 0.07]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.035, 0.035, LAP_W * 0.72, 24]} />
        <meshStandardMaterial {...ALU_DARK} />
      </mesh>

      {/* lid */}
      <group ref={hinge} position={[0, BASE_H + 0.02, -LAP_D / 2 + 0.07]}>
        <group position={[0, LID_H / 2, 0]}>
          <mesh geometry={lidGeo}>
            <meshStandardMaterial {...ALU} />
          </mesh>
          <mesh position-z={LID_T / 2 + 0.0008}>
            <shapeGeometry args={[bezel]} />
            <meshStandardMaterial {...GLASS_BLACK} />
          </mesh>
          <group position={[0, 0.02, LID_T / 2 + 0.0016]}>
            <Screen
              textures={textures}
              active={active}
              width={SCREEN_W}
              height={SCREEN_H}
              win={1024 / 1.6 / 4096}
              radius={0.022}
              power={power}
            />
          </group>
          {/* the screen lights the keyboard */}
          <pointLight
            ref={glow}
            position={[0, -0.2, 0.9]}
            color="#ffe6bd"
            distance={3.2}
            decay={2}
            intensity={0}
          />
        </group>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Phone                                                              */
/* ------------------------------------------------------------------ */

const PH_W = 0.86;
const PH_H = 1.78;
const PH_T = 0.09;
const PH_SCREEN_W = PH_W - 0.055;
const PH_SCREEN_H = PH_H - 0.055;

function Phone({
  textures,
  active,
  power,
}: {
  textures: (THREE.Texture | null)[];
  active: number;
  power: React.RefObject<number>;
}) {
  const body = useMemo(() => slabGeometry(PH_W, PH_H, PH_T, 0.13), []);
  const glass = useMemo(
    () => roundedRectShape(PH_W - 0.022, PH_H - 0.022, 0.12),
    []
  );
  const island = useMemo(() => roundedRectShape(0.24, 0.07, 0.035), []);
  const aspect = PH_SCREEN_W / PH_SCREEN_H;
  return (
    <group>
      <mesh geometry={body}>
        <meshStandardMaterial {...TITANIUM} />
      </mesh>
      <mesh position-z={PH_T / 2 + 0.0008}>
        <shapeGeometry args={[glass]} />
        <meshStandardMaterial {...GLASS_BLACK} />
      </mesh>
      <group position-z={PH_T / 2 + 0.0016}>
        <Screen
          textures={textures}
          active={active}
          width={PH_SCREEN_W}
          height={PH_SCREEN_H}
          win={512 / aspect / 4096}
          radius={0.062}
          power={power}
        />
      </group>
      {/* dynamic island */}
      <mesh position={[0, PH_SCREEN_H / 2 - 0.085, PH_T / 2 + 0.0024]}>
        <shapeGeometry args={[island]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      {/* side buttons */}
      <mesh position={[PH_W / 2 + 0.004, 0.25, 0]}>
        <boxGeometry args={[0.012, 0.26, 0.03]} />
        <meshStandardMaterial {...TITANIUM} />
      </mesh>
      <mesh position={[-PH_W / 2 - 0.004, 0.38, 0]}>
        <boxGeometry args={[0.012, 0.14, 0.03]} />
        <meshStandardMaterial {...TITANIUM} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene                                                              */
/* ------------------------------------------------------------------ */

function Mandala() {
  const ref = useRef<THREE.Mesh>(null);
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    let alive = true;
    let made: THREE.Texture | null = null;
    new THREE.TextureLoader().load("/mandala.png", (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      made = t;
      if (alive) setTex(t);
    });
    return () => {
      alive = false;
      made?.dispose();
    };
  }, []);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.02;
  });
  if (!tex) return null;
  return (
    <mesh ref={ref} position={[0, 1.4, -3.2]}>
      <planeGeometry args={[9, 9]} />
      <meshBasicMaterial
        map={tex}
        transparent
        color="#E8B44A"
        opacity={0.22}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

function Scene({ projects, active, onReady }: Omit<Props, "paused">) {
  const size = useThree((s) => s.size);
  const compact = size.width < 768;

  const desktopUrls = useMemo(() => projects.map((p) => p.desktopSrc), [projects]);
  const mobileUrls = useMemo(() => projects.map((p) => p.mobileSrc), [projects]);

  const [lit, setLit] = useState(false);
  const desktopTex = useScreenTextures(desktopUrls, () => setLit(true));
  const mobileTex = useScreenTextures(mobileUrls);

  const rig = useRef<THREE.Group>(null);
  const laptop = useRef<THREE.Group>(null);
  const phone = useRef<THREE.Group>(null);
  const lid = useRef(Math.PI / 2);
  const power = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0, scroll: 0 });
  const clock = useRef(0);
  const readyFired = useRef(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    clock.current += d;
    const t = clock.current;

    if (!readyFired.current) {
      readyFired.current = true;
      onReady?.();
    }

    // Lid opens once the first screenshot is in, then the screens power on.
    const lidTarget = lit ? LID_OPEN : Math.PI / 2;
    lid.current += (lidTarget - lid.current) * (1 - Math.exp(-d * 2.6));
    const open = 1 - (lid.current - LID_OPEN) / (Math.PI / 2 - LID_OPEN);
    const powerTarget = lit && open > 0.55 ? 1 : 0;
    power.current += (powerTarget - power.current) * (1 - Math.exp(-d * 3));

    const s = smooth.current;
    const k = 1 - Math.exp(-d * 3.5);
    s.x += (pointer.current.x - s.x) * k;
    s.y += (pointer.current.y - s.y) * k;
    const sc = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    s.scroll += (sc - s.scroll) * (1 - Math.exp(-d * 8));

    if (rig.current) {
      rig.current.rotation.y = s.x * 0.16 + s.scroll * 0.55;
      rig.current.rotation.x = s.y * 0.06 - s.scroll * 0.12;
      rig.current.position.y = s.scroll * 1.1;
    }
    if (laptop.current) {
      laptop.current.position.y = Math.sin(t * 0.7) * 0.035;
    }
    if (phone.current) {
      phone.current.position.y =
        (compact ? 0.98 : 1.02) + Math.sin(t * 0.9 + 1.3) * 0.06;
      phone.current.rotation.z = Math.sin(t * 0.6) * 0.025;
      phone.current.rotation.y =
        (compact ? 0.22 : 0.42) + Math.sin(t * 0.5) * 0.05 - s.x * 0.12;
    }

    // Camera eases back as the hero scrolls away.
    const cam = state.camera;
    cam.position.z = (compact ? 11.5 : 9.6) + s.scroll * 1.6;
    cam.lookAt(0, compact ? 1.75 : 1.0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#fff1d6" />
      <directionalLight position={[-6, 3, -2]} intensity={1.1} color="#E8B44A" />

      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#060504"]} />
        <Lightformer
          form="rect"
          intensity={5}
          color="#fff3dc"
          position={[0, 6, -1]}
          rotation-x={Math.PI / 2}
          scale={[12, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={7}
          color="#E8B44A"
          position={[-7, 2, 1]}
          rotation-y={Math.PI / 2}
          scale={[3, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color="#CC6B3E"
          position={[7, 1.5, 0]}
          rotation-y={-Math.PI / 2}
          scale={[3, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#fff6e6"
          position={[0, 2.5, 9]}
          scale={[14, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          color="#ffffff"
          position={[3, 4, 5]}
          rotation-x={-0.6}
          scale={[4, 1.2, 1]}
        />
      </Environment>

      <Mandala />

      <group
        position={compact ? [0, 0.1, 0] : [1.55, 0.35, 0]}
        scale={compact ? 1.06 : 1.12}
      >
        <group ref={rig}>
          <group
            ref={laptop}
            rotation-y={compact ? -0.2 : -0.34}
            position={compact ? [0.45, 0.75, -1.0] : [0, 0, 0]}
          >
            <Laptop
              textures={desktopTex}
              active={active}
              lid={lid}
              power={power}
            />
          </group>

          <group
            position={compact ? [-0.85, 0.05, 1.2] : [-2.5, 0, 1.05]}
            scale={compact ? 1.25 : 0.92}
          >
            <group ref={phone} position-y={1.02}>
              <Phone textures={mobileTex} active={active} power={power} />
            </group>
          </group>

          {!compact && (
            <ContactShadows
              position={[0, -0.005, 0]}
              opacity={0.75}
              scale={12}
              blur={2.4}
              far={3}
              resolution={512}
              color="#000000"
            />
          )}
        </group>
      </group>

      <Sparkles
        count={compact ? 36 : 90}
        scale={compact ? [6, 6, 5] : [13, 6, 7]}
        position={[0, 1.6, 0]}
        size={compact ? 2 : 2.6}
        speed={0.28}
        opacity={0.55}
        color="#E8B44A"
      />
    </>
  );
}

export default function DeviceStage({ projects, active, paused, onReady }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 1.7, 9.6], fov: 30, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Scene projects={projects} active={active} onReady={onReady} />
    </Canvas>
  );
}
