import { cn } from "@/lib/utils";

interface Static3DFallbackProps {
  variant?: "hero" | "category" | "about";
  accentHex?: string;
  label?: string;
  className?: string;
}

/**
 * High-craft static geometric fallback rendered when WebGL is unavailable
 * or during initial non-blocking lazy hydration of 3D scenes.
 */
export function Static3DFallback({
  variant = "hero",
  accentHex = "#D5FF35",
  label = "Z2Z // DIGITAL UNIVERSE",
  className,
}: Static3DFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-ink/80 border border-paper/15",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full max-h-[420px] max-w-[420px] p-6"
      >
        <defs>
          <pattern id="z2z-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#F4F0E8" fillOpacity="0.2" />
          </pattern>
        </defs>
        <rect width="400" height="400" fill="url(#z2z-dots)" />

        {variant === "hero" && (
          <g>
            {/* Outer wireframe ring */}
            <circle
              cx="200"
              cy="200"
              r="142"
              fill="none"
              stroke={accentHex}
              strokeWidth="2"
              strokeDasharray="10 8"
            />
            <rect
              x="92"
              y="92"
              width="216"
              height="216"
              fill="none"
              stroke="#526BFF"
              strokeWidth="2"
              transform="rotate(14 200 200)"
            />
            {/* Geometric Z2Z monolith */}
            <polygon
              points="115,125 285,125 285,165 175,240 285,240 285,280 115,280 115,240 225,165 115,165"
              fill="#101010"
              stroke={accentHex}
              strokeWidth="4"
            />
            {/* Floating browser tab accent */}
            <rect x="245" y="72" width="102" height="58" fill="#FF5B45" stroke="#101010" strokeWidth="3" />
            <circle cx="262" cy="88" r="4" fill="#101010" />
            <circle cx="276" cy="88" r="4" fill="#101010" />
            <rect x="256" y="102" width="76" height="10" fill="#F4F0E8" />
          </g>
        )}

        {variant === "category" && (
          <g>
            <polygon
              points="200,55 325,145 280,305 120,305 75,145"
              fill="none"
              stroke={accentHex}
              strokeWidth="4"
            />
            <polygon
              points="200,105 280,165 250,265 150,265 120,165"
              fill={accentHex}
              fillOpacity="0.16"
              stroke="#F4F0E8"
              strokeWidth="2"
            />
            <circle cx="200" cy="200" r="24" fill={accentHex} />
          </g>
        )}

        {variant === "about" && (
          <g>
            <rect x="105" y="105" width="190" height="190" fill="none" stroke="#F4F0E8" strokeWidth="3" />
            <rect
              x="130"
              y="130"
              width="140"
              height="140"
              fill="none"
              stroke="#D5FF35"
              strokeWidth="3"
              transform="rotate(24 200 200)"
            />
            <rect
              x="155"
              y="155"
              width="90"
              height="90"
              fill="#526BFF"
              fillOpacity="0.35"
              stroke="#FF5B45"
              strokeWidth="3"
              transform="rotate(48 200 200)"
            />
          </g>
        )}
      </svg>

      <span className="absolute bottom-3 left-3 bg-ink/90 border border-paper/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-paper/60">
        {label}
      </span>
    </div>
  );
}
