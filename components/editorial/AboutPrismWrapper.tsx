"use client";

import dynamic from "next/dynamic";
import { Static3DFallback } from "@/components/3d/Static3DFallback";

const AboutPrismCanvas = dynamic(
  () =>
    import("@/components/3d/AboutPrismCanvas").then(
      (mod) => mod.AboutPrismCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <Static3DFallback
        variant="about"
        label="LOADING PERSPECTIVE PRISM..."
        className="h-[320px] sm:h-[380px]"
      />
    ),
  }
);

export function AboutPrismWrapper() {
  return <AboutPrismCanvas />;
}
