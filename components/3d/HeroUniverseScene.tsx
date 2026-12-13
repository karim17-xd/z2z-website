"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

interface HeroUniverseSceneProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

/**
 * Procedural 3D Z-monolith constructed from extruded geometric bars
 * representing Z2Z's kinetic typography in three dimensions.
 */
function ZMonolith({
  position,
  scale = 1,
  color = "#101010",
  edgeColor = "#D5FF35",
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
  edgeColor?: string;
  rotation?: [number, number, number];
}) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    // Crisp brutalist "Z" silhouette
    s.moveTo(-0.85, 0.95);
    s.lineTo(0.85, 0.95);
    s.lineTo(0.85, 0.52);
    s.lineTo(-0.22, -0.52);
    s.lineTo(0.85, -0.52);
    s.lineTo(0.85, -0.95);
    s.lineTo(-0.85, -0.95);
    s.lineTo(-0.85, -0.52);
    s.lineTo(0.22, 0.52);
    s.lineTo(-0.85, 0.52);
    s.closePath();
    return s;
  }, []);

  const geometry = useMemo(() => {
    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 2,
    });
    extrude.center();
    return extrude;
  }, [shape]);

  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 25), [geometry]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={color}
          metalness={0.82}
          roughness={0.22}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={edgeColor} />
      </lineSegments>
    </group>
  );
}

/**
 * Floating brutalist browser window frame representing the internet canvas.
 */
function FloatingBrowserFrame({
  position,
  rotation,
  accent,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  accent: string;
  scale?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Frame body */}
      <mesh>
        <boxGeometry args={[1.45, 0.96, 0.06]} />
        <meshStandardMaterial color="#161616" metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Top titlebar */}
      <mesh position={[0, 0.39, 0.035]}>
        <boxGeometry args={[1.41, 0.16, 0.02]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} roughness={0.3} />
      </mesh>
      {/* Screen inner graphic bars */}
      <mesh position={[-0.22, 0.08, 0.036]}>
        <boxGeometry args={[0.78, 0.12, 0.01]} />
        <meshStandardMaterial color="#F4F0E8" roughness={0.6} />
      </mesh>
      <mesh position={[-0.36, -0.14, 0.036]}>
        <boxGeometry args={[0.5, 0.08, 0.01]} />
        <meshStandardMaterial color={accent} roughness={0.4} />
      </mesh>
    </group>
  );
}

/**
 * Instanced digital dust particles — single draw call for performance.
 */
function DigitalParticles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const radius = 2.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      temp.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        scale: 0.025 + Math.random() * 0.045,
        speed: 0.3 + Math.random() * 0.7,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const inst = meshRef.current;
    if (!inst) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      dummy.position.set(
        p.x,
        p.y + Math.sin(t * p.speed + p.offset) * 0.18,
        p.z
      );
      dummy.rotation.set(t * 0.4 + p.offset, t * 0.3, 0);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#D5FF35" emissive="#D5FF35" emissiveIntensity={0.4} />
    </instancedMesh>
  );
}

export function HeroUniverseScene({ reducedMotion, isMobile }: HeroUniverseSceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const redShardRef = useRef<THREE.Mesh>(null);
  const blueCoreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rigRef.current) {
      // Smooth cursor + subtle scroll reaction
      const scrollRatio =
        typeof window !== "undefined" ? Math.min(window.scrollY / 900, 1) : 0;
      const targetRotY = reducedMotion
        ? 0.25
        : state.pointer.x * (isMobile ? 0.18 : 0.45) + t * 0.14;
      const targetRotX = reducedMotion
        ? 0.08
        : -state.pointer.y * (isMobile ? 0.12 : 0.28) + scrollRatio * 0.45;

      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        dt * 3.2
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        dt * 3.2
      );
    }

    if (!reducedMotion) {
      if (coreRingRef.current) {
        coreRingRef.current.rotation.z = t * 0.35;
        coreRingRef.current.rotation.x = Math.PI * 0.32 + Math.sin(t * 0.5) * 0.15;
      }
      if (redShardRef.current) {
        redShardRef.current.rotation.x = t * 0.55;
        redShardRef.current.rotation.y = t * 0.4;
      }
      if (blueCoreRef.current) {
        blueCoreRef.current.rotation.y = -t * 0.45;
        blueCoreRef.current.rotation.z = t * 0.25;
      }
    }
  });

  return (
    <>
      <color attach="background" args={["#101010"]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 5]} intensity={2.2} color="#F4F0E8" />
      <pointLight position={[-4, 2, 3]} intensity={14} color="#D5FF35" distance={14} />
      <pointLight position={[4, -3, 2]} intensity={12} color="#526BFF" distance={14} />
      <pointLight position={[0, 4, -3]} intensity={10} color="#FF5B45" distance={14} />

      <group ref={rigRef} scale={isMobile ? 0.82 : 1.02}>
        {/* Primary Z2Z Architectural Totem: Twin offset Z monoliths flanking a crystalline/electric core */}
        <Float
          speed={reducedMotion ? 0 : 1.6}
          rotationIntensity={reducedMotion ? 0 : 0.2}
          floatIntensity={reducedMotion ? 0 : 0.45}
        >
          <ZMonolith
            position={[-0.78, 0.12, 0.32]}
            scale={0.86}
            color="#151515"
            edgeColor="#D5FF35"
            rotation={[0.08, 0.24, 0.04]}
          />
          <ZMonolith
            position={[0.82, -0.14, -0.26]}
            scale={0.86}
            color="#D5FF35"
            edgeColor="#101010"
            rotation={[-0.08, -0.24, -0.05]}
          />

          {/* Center Electric Blue faceted octahedron representing the "2" bridge */}
          <mesh ref={blueCoreRef} position={[0, 0, 0.05]}>
            <octahedronGeometry args={[0.64, 0]} />
            {isMobile ? (
              <meshStandardMaterial
                color="#526BFF"
                metalness={0.8}
                roughness={0.18}
              />
            ) : (
              <MeshTransmissionMaterial
                color="#526BFF"
                thickness={0.8}
                roughness={0.14}
                transmission={0.72}
                ior={1.45}
                chromaticAberration={0.08}
                backside
              />
            )}
          </mesh>
        </Float>

        {/* Orbital Acid-Lime Wireframe Ring */}
        <mesh ref={coreRingRef}>
          <torusGeometry args={[2.05, 0.032, 12, 72]} />
          <meshStandardMaterial
            color="#D5FF35"
            emissive="#D5FF35"
            emissiveIntensity={0.45}
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>

        {/* Chaos Red Geometric Glitch Shard */}
        <Float speed={reducedMotion ? 0 : 2.2} floatIntensity={reducedMotion ? 0 : 0.6}>
          <mesh ref={redShardRef} position={[-1.95, -1.15, 0.7]}>
            <tetrahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#FF5B45"
              metalness={0.45}
              roughness={0.28}
            />
          </mesh>
        </Float>

        {/* Floating Browser Windows */}
        <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={reducedMotion ? 0 : 0.5}>
          <FloatingBrowserFrame
            position={[1.95, 1.15, -0.35]}
            rotation={[0.14, -0.45, -0.08]}
            accent="#FF5B45"
            scale={0.72}
          />
        </Float>

        {!isMobile && (
          <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={reducedMotion ? 0 : 0.4}>
            <FloatingBrowserFrame
              position={[-1.85, 1.28, -0.85]}
              rotation={[-0.1, 0.42, 0.1]}
              accent="#526BFF"
              scale={0.62}
            />
          </Float>
        )}

        {/* Instanced Digital Dust */}
        <DigitalParticles count={isMobile ? 28 : 64} reducedMotion={reducedMotion} />
      </group>
    </>
  );
}
