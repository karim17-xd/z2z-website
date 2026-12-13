"use client";

import React, { Component, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useSceneGuard } from "./useSceneGuard";
import { Static3DFallback } from "./Static3DFallback";
import { HeroUniverseScene } from "./HeroUniverseScene";

class WebGLErrorBoundary extends Component<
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

export function HeroUniverseCanvas() {
  const { ref, webglSupported, isVisible, reducedMotion, isMobile, mounted } =
    useSceneGuard();

  const fallback = (
    <Static3DFallback
      variant="hero"
      label="Z2Z // DIGITAL UNIVERSE (STATIC MODE)"
      className="min-h-[340px] sm:min-h-[440px]"
    />
  );

  return (
    <div
      ref={ref}
      className="relative h-[360px] sm:h-[460px] lg:h-[540px] w-full border-2 border-paper/20 bg-ink overflow-hidden"
      aria-label="Interactive 3D Z2Z Digital Universe sculpture"
    >
      {/* Top-left technical overlay tag */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-2 bg-ink/85 border border-paper/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-lime">
        <span className="h-2 w-2 rounded-full bg-lime animate-pulse" />
        <span>Z2Z_UNIVERSE.3D</span>
      </div>

      {/* Bottom-right interaction hint */}
      <div className="pointer-events-none absolute bottom-3 right-3 z-10 bg-ink/85 border border-paper/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-paper/65">
        {isMobile ? "TOUCH / SCROLL REACTIVE" : "MOVE CURSOR TO SHIFT PERSPECTIVE"}
      </div>

      {!mounted || !webglSupported ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              frameloop={isVisible ? "always" : "never"}
              dpr={isMobile ? [1, 1.25] : [1, 1.75]}
              camera={{ position: [0, 0, 5.4], fov: 42 }}
              gl={{
                antialias: true,
                powerPreference: "high-performance",
                alpha: false,
              }}
            >
              <HeroUniverseScene
                reducedMotion={reducedMotion}
                isMobile={isMobile}
              />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
