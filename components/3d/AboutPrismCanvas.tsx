"use client";

import React, { Component, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSceneGuard } from "./useSceneGuard";
import { Static3DFallback } from "./Static3DFallback";

class AboutErrorBoundary extends Component<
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

function PerspectivePrismScene({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const midRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.25;
      outerRef.current.rotation.x += dt * 0.14;
    }
    if (midRef.current) {
      midRef.current.rotation.y -= dt * 0.4;
      midRef.current.rotation.z += dt * 0.22;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= dt * 0.55;
      innerRef.current.rotation.y += dt * 0.35;
      innerRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.12;
    }
  });

  return (
    <>
      <color attach="background" args={["#101010"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 5]} intensity={2.1} color="#F4F0E8" />
      <pointLight position={[-3, 2, 3]} intensity={10} color="#D5FF35" distance={12} />
      <pointLight position={[3, -2, 2]} intensity={10} color="#FF5B45" distance={12} />

      {/* Nested perspective cubes representing "Think Again" */}
      <mesh ref={outerRef}>
        <boxGeometry args={[2.1, 2.1, 2.1]} />
        <meshBasicMaterial color="#F4F0E8" wireframe />
      </mesh>
      <mesh ref={midRef}>
        <boxGeometry args={[1.38, 1.38, 1.38]} />
        <meshStandardMaterial
          color="#526BFF"
          metalness={0.65}
          roughness={0.22}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color="#D5FF35"
          emissive="#D5FF35"
          emissiveIntensity={0.35}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>
    </>
  );
}

export function AboutPrismCanvas() {
  const { ref, webglSupported, isVisible, reducedMotion, isMobile, mounted } =
    useSceneGuard();

  const fallback = (
    <Static3DFallback variant="about" label="THINK AGAIN // MULTI-PERSPECTIVE" />
  );

  return (
    <div
      ref={ref}
      className="relative h-[320px] sm:h-[380px] w-full border-2 border-paper/20 bg-ink overflow-hidden"
      aria-label="3D multi-perspective geometric sculpture"
    >
      <div className="pointer-events-none absolute top-3 left-3 z-10 bg-ink/85 border border-paper/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-lime">
        PERSPECTIVE_PRISM.3D
      </div>

      {!mounted || !webglSupported ? (
        fallback
      ) : (
        <AboutErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              frameloop={isVisible ? "always" : "never"}
              dpr={isMobile ? [1, 1.25] : [1, 1.6]}
              camera={{ position: [0, 0, 4.6], fov: 42 }}
              gl={{ antialias: true, powerPreference: "high-performance" }}
            >
              <PerspectivePrismScene reducedMotion={reducedMotion} />
            </Canvas>
          </Suspense>
        </AboutErrorBoundary>
      )}
    </div>
  );
}
