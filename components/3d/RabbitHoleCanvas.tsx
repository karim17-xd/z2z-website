"use client";

import React, { Component, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CategoryMeta } from "@/content/categories/categories";
import { useSceneGuard } from "./useSceneGuard";
import { Static3DFallback } from "./Static3DFallback";

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CategoryArtifactMesh({
  geometryType,
  accentHex,
  reducedMotion,
}: {
  geometryType: CategoryMeta["geometryType"];
  accentHex: string;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.55;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.28;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= dt * 0.35;
      wireRef.current.rotation.z += dt * 0.2;
    }
  });

  return (
    <>
      <color attach="background" args={["#101010"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 4]} intensity={2} color="#F4F0E8" />
      <pointLight position={[-3, -2, 3]} intensity={10} color={accentHex} distance={10} />

      <group ref={groupRef}>
        {geometryType === "octahedron" && (
          <mesh>
            <octahedronGeometry args={[1.15, 0]} />
            <meshStandardMaterial color={accentHex} metalness={0.55} roughness={0.25} />
          </mesh>
        )}
        {geometryType === "torusKnot" && (
          <mesh>
            <torusKnotGeometry args={[0.78, 0.24, 96, 16]} />
            <meshStandardMaterial color={accentHex} metalness={0.7} roughness={0.2} />
          </mesh>
        )}
        {geometryType === "icosahedron" && (
          <mesh>
            <icosahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial color={accentHex} metalness={0.45} roughness={0.3} />
          </mesh>
        )}
        {geometryType === "boxCluster" && (
          <group>
            <mesh position={[-0.45, 0.32, 0.1]}>
              <boxGeometry args={[0.85, 0.85, 0.85]} />
              <meshStandardMaterial color={accentHex} metalness={0.65} roughness={0.22} />
            </mesh>
            <mesh position={[0.45, -0.32, -0.15]}>
              <boxGeometry args={[0.72, 0.72, 0.72]} />
              <meshStandardMaterial color="#D5FF35" metalness={0.5} roughness={0.3} />
            </mesh>
          </group>
        )}
        {geometryType === "prism" && (
          <mesh>
            <cylinderGeometry args={[0.95, 0.95, 1.45, 3]} />
            <meshStandardMaterial color={accentHex} metalness={0.5} roughness={0.28} />
          </mesh>
        )}
        {geometryType === "torus" && (
          <mesh>
            <torusGeometry args={[0.92, 0.34, 18, 48]} />
            <meshStandardMaterial color={accentHex} metalness={0.6} roughness={0.22} />
          </mesh>
        )}
      </group>

      {/* Outer brutalist wireframe cage */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.65, 0]} />
        <meshBasicMaterial color="#F4F0E8" wireframe transparent opacity={0.22} />
      </mesh>
    </>
  );
}

export function RabbitHoleCanvas({
  category,
}: {
  category: CategoryMeta;
}) {
  const { ref, webglSupported, isVisible, reducedMotion, isMobile, mounted } =
    useSceneGuard();

  const fallback = (
    <Static3DFallback
      variant="category"
      accentHex={category.accentHex}
      label={`${category.index} // ${category.shortName}`}
    />
  );

  return (
    <div
      ref={ref}
      className="relative h-[260px] sm:h-[300px] w-full border-2 border-paper/20 bg-ink overflow-hidden"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 bg-ink/85 border border-paper/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-paper/70">
        ARTIFACT // {category.index}
      </div>

      {!mounted || !webglSupported ? (
        fallback
      ) : (
        <SceneErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              frameloop={isVisible ? "always" : "never"}
              dpr={isMobile ? [1, 1.2] : [1, 1.5]}
              camera={{ position: [0, 0, 4.1], fov: 42 }}
              gl={{ antialias: true, powerPreference: "high-performance" }}
            >
              <CategoryArtifactMesh
                geometryType={category.geometryType}
                accentHex={category.accentHex}
                reducedMotion={reducedMotion}
              />
            </Canvas>
          </Suspense>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
