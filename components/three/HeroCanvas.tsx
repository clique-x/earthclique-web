"use client";

import { useEffect, type ComponentRef, type RefObject } from "react";
import type { Mesh } from "three";
import { Canvas } from "@react-three/fiber";
import { Icosahedron, MeshDistortMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

export type DistortMaterialRef = ComponentRef<typeof MeshDistortMaterial>;

type HeroCanvasProps = {
  meshRef: RefObject<Mesh | null>;
  materialRef: RefObject<DistortMaterialRef | null>;
  onReady?: () => void;
};

export default function HeroCanvas({
  meshRef,
  materialRef,
  onReady,
}: HeroCanvasProps) {
  useEffect(() => {
    const id = requestAnimationFrame(() => onReady?.());
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.2}
        color="#E8B44A"
      />
      <directionalLight
        position={[-5, -3, -2]}
        intensity={0.45}
        color="#9DB07E"
      />

      <Icosahedron ref={meshRef} args={[1.5, 4]} position={[1.2, 0, 0]}>
        <MeshDistortMaterial
          ref={materialRef}
          color="#E8B44A"
          distort={0.4}
          speed={2}
          roughness={0.4}
          metalness={0.3}
        />
      </Icosahedron>

      <EffectComposer>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
