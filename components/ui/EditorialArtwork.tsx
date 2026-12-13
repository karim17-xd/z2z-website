import { cn } from "@/lib/utils";
import type { ArticleFrontmatter } from "@/lib/articles";

interface EditorialArtworkProps {
  variant: ArticleFrontmatter["artworkVariant"];
  className?: string;
  compact?: boolean;
}

/**
 * Art-directed brutalist-magazine SVG editorial illustrations.
 * Zero stock photography, zero generic gradients — built strictly
 * from Z2Z's 5-color palette (#101010, #D5FF35, #F4F0E8, #FF5B45, #526BFF).
 */
export function EditorialArtwork({
  variant,
  className,
  compact = false,
}: EditorialArtworkProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-2 border-paper/20 bg-ink select-none",
        compact ? "aspect-[16/10]" : "aspect-[16/9]",
        className
      )}
      aria-hidden="true"
    >
      {variant === "attention-eye" && (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <rect width="800" height="450" fill="#101010" />
          {/* Background grid */}
          <g stroke="#F4F0E8" strokeOpacity="0.12" strokeWidth="1">
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} />
            ))}
          </g>
          {/* Floating notification bars */}
          <rect x="46" y="42" width="180" height="34" fill="#FF5B45" />
          <text x="60" y="64" fill="#101010" fontSize="14" fontFamily="monospace" fontWeight="700">
            +99 NOTIFICATIONS
          </text>
          <rect x="570" y="365" width="185" height="34" fill="#526BFF" />
          <text x="586" y="387" fill="#F4F0E8" fontSize="13" fontFamily="monospace" fontWeight="700">
            DWELL_TIME: 47m 12s
          </text>
          {/* Giant Stylized Eye */}
          <path
            d="M 110 225 Q 400 20 690 225 Q 400 430 110 225 Z"
            fill="#F4F0E8"
            stroke="#101010"
            strokeWidth="6"
          />
          <circle cx="400" cy="225" r="96" fill="#101010" />
          <circle cx="400" cy="225" r="64" fill="#D5FF35" />
          <circle cx="400" cy="225" r="24" fill="#101010" />
          {/* Crosshair */}
          <line x1="400" y1="60" x2="400" y2="390" stroke="#FF5B45" strokeWidth="2.5" strokeDasharray="8 6" />
          <line x1="160" y1="225" x2="640" y2="225" stroke="#FF5B45" strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="330" y="155" width="140" height="140" fill="none" stroke="#526BFF" strokeWidth="2" />
        </svg>
      )}

      {variant === "camera-mirror" && (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <rect width="800" height="450" fill="#F4F0E8" />
          {/* Tilted dark frame */}
          <rect x="60" y="45" width="680" height="360" fill="#101010" />
          {/* Viewfinder corners */}
          <g stroke="#D5FF35" strokeWidth="5" fill="none">
            <path d="M 100 120 L 100 85 L 135 85" />
            <path d="M 665 85 L 700 85 L 700 120" />
            <path d="M 100 330 L 100 365 L 135 365" />
            <path d="M 665 365 L 700 365 L 700 330" />
          </g>
          {/* REC indicator */}
          <circle cx="145" cy="122" r="10" fill="#FF5B45" />
          <text x="166" y="128" fill="#F4F0E8" fontSize="18" fontFamily="monospace" fontWeight="700">
            REC // STORY 00:15
          </text>
          {/* Nested phone screens receding into infinity */}
          <rect x="270" y="95" width="260" height="260" fill="none" stroke="#F4F0E8" strokeWidth="3" />
          <rect x="310" y="125" width="180" height="200" fill="none" stroke="#FF5B45" strokeWidth="3" />
          <rect x="345" y="155" width="110" height="140" fill="#526BFF" />
          <rect x="370" y="185" width="60" height="80" fill="#D5FF35" />
          <circle cx="400" cy="225" r="14" fill="#101010" />
          <text x="530" y="345" fill="#D5FF35" fontSize="14" fontFamily="monospace" fontWeight="700">
            REALITY NOT FOUND
          </text>
        </svg>
      )}

      {variant === "ai-circuit" && (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <rect width="800" height="450" fill="#526BFF" />
          {/* Diagonal brutalist stripes */}
          <polygon points="0,450 280,0 440,0 160,450" fill="#101010" />
          <polygon points="480,450 760,0 800,0 800,450" fill="#101010" />
          {/* Split Brain / Chip */}
          <rect x="230" y="90" width="340" height="270" fill="#F4F0E8" stroke="#101010" strokeWidth="8" />
          <line x1="400" y1="90" x2="400" y2="360" stroke="#101010" strokeWidth="6" />
          {/* Left: organic waves */}
          <path d="M 260 155 Q 315 120 370 155 T 370 215 T 260 275" fill="none" stroke="#FF5B45" strokeWidth="7" />
          <circle cx="315" cy="310" r="24" fill="#101010" />
          {/* Right: rigid grid / tokens */}
          <rect x="425" y="120" width="120" height="26" fill="#101010" />
          <rect x="425" y="160" width="90" height="26" fill="#D5FF35" stroke="#101010" strokeWidth="3" />
          <rect x="425" y="200" width="120" height="26" fill="#101010" />
          <rect x="425" y="240" width="75" height="26" fill="#526BFF" />
          <text x="425" y="325" fill="#101010" fontSize="18" fontFamily="monospace" fontWeight="700">
            PROMPT &gt;_
          </text>
        </svg>
      )}

      {variant === "productivity-loop" && (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <rect width="800" height="450" fill="#D5FF35" />
          {/* Repeating checklist blocks */}
          <g fill="#101010">
            <rect x="60" y="55" width="310" height="62" />
            <rect x="90" y="135" width="310" height="62" />
            <rect x="120" y="215" width="310" height="62" />
            <rect x="150" y="295" width="310" height="62" fill="#FF5B45" />
          </g>
          <text x="84" y="93" fill="#F4F0E8" fontSize="20" fontFamily="monospace" fontWeight="700">
            [x] 04:45 ICE BATH
          </text>
          <text x="114" y="173" fill="#F4F0E8" fontSize="20" fontFamily="monospace" fontWeight="700">
            [x] COLOR CODE NOTION
          </text>
          <text x="144" y="253" fill="#F4F0E8" fontSize="20" fontFamily="monospace" fontWeight="700">
            [x] OPTIMIZE HOBBY
          </text>
          <text x="174" y="333" fill="#101010" fontSize="20" fontFamily="monospace" fontWeight="700">
            [ ] ACTUALLY LIVE
          </text>
          {/* Giant spiral loop */}
          <circle cx="615" cy="225" r="125" fill="none" stroke="#101010" strokeWidth="14" strokeDasharray="40 16" />
          <circle cx="615" cy="225" r="72" fill="#101010" />
          <text x="572" y="233" fill="#D5FF35" fontSize="24" fontFamily="monospace" fontWeight="700">
            LOOP
          </text>
        </svg>
      )}

      {variant === "viral-static" && (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <rect width="800" height="450" fill="#FF5B45" />
          {/* Broken TV signal bars */}
          <rect x="0" y="0" width="115" height="450" fill="#101010" />
          <rect x="115" y="0" width="115" height="450" fill="#F4F0E8" />
          <rect x="230" y="0" width="115" height="450" fill="#D5FF35" />
          <rect x="345" y="0" width="115" height="450" fill="#526BFF" />
          <rect x="460" y="0" width="115" height="450" fill="#101010" />
          {/* Glitch banner */}
          <rect x="70" y="155" width="660" height="140" fill="#101010" stroke="#F4F0E8" strokeWidth="6" />
          <text x="110" y="222" fill="#D5FF35" fontSize="42" fontFamily="monospace" fontWeight="700">
            RAGE_BAIT.EXE
          </text>
          <text x="112" y="264" fill="#F4F0E8" fontSize="18" fontFamily="monospace">
            ENGAGEMENT UP 420% // SUBSTANCE 0%
          </text>
        </svg>
      )}

      {variant === "homogenized-grid" && (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <rect width="800" height="450" fill="#F4F0E8" />
          {/* Identical boring cards */}
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={55 + col * 175}
                y={55 + row * 175}
                width="145"
                height="145"
                rx="22"
                fill={col === 2 && row === 1 ? "#D5FF35" : "#E5DFD2"}
                stroke="#101010"
                strokeWidth={col === 2 && row === 1 ? "6" : "2"}
                transform={col === 2 && row === 1 ? "rotate(-9 477 302)" : undefined}
              />
            ))
          )}
          <text
            x="422"
            y="312"
            fill="#101010"
            fontSize="26"
            fontFamily="monospace"
            fontWeight="700"
            transform="rotate(-9 477 302)"
          >
            Z2Z!
          </text>
        </svg>
      )}

      {variant === "rabbit-hole-clock" && (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <rect width="800" height="450" fill="#101010" />
          {/* Concentric tunnel rings */}
          {[190, 150, 115, 80, 48].map((r, i) => (
            <circle
              key={r}
              cx="400"
              cy="225"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? "#D5FF35" : "#526BFF"}
              strokeWidth={6 - i * 0.7}
            />
          ))}
          <circle cx="400" cy="225" r="18" fill="#FF5B45" />
          <text x="58" y="88" fill="#F4F0E8" fontSize="28" fontFamily="monospace" fontWeight="700">
            03:14 AM
          </text>
          <text x="545" y="395" fill="#D5FF35" fontSize="18" fontFamily="monospace" fontWeight="700">
            TAB #47 // CURIOUS
          </text>
        </svg>
      )}
    </div>
  );
}
