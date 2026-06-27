import { cn } from "@/lib/utils";

/**
 * Original abstract architectural composition — stylised towers and a wave
 * that echo the Facilus mark. Pure SVG, decorative, no third-party imagery.
 */
export function BrandVisual({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)} aria-hidden="true">
      <svg
        viewBox="0 0 520 560"
        fill="none"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <defs>
          <linearGradient id="bvSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbfaf5" />
            <stop offset="1" stopColor="#eef1ec" />
          </linearGradient>
          <linearGradient id="bvTowerA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c4537" />
            <stop offset="1" stopColor="#163a2e" />
          </linearGradient>
          <linearGradient id="bvTowerB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2f6e58" />
            <stop offset="1" stopColor="#235a47" />
          </linearGradient>
          <linearGradient id="bvWave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#109bc9" />
            <stop offset="1" stopColor="#1e54d6" />
          </linearGradient>
          <clipPath id="bvCard">
            <rect width="520" height="560" rx="32" />
          </clipPath>
        </defs>

        <g clipPath="url(#bvCard)">
          <rect width="520" height="560" fill="url(#bvSky)" />

          {/* faint grid */}
          <g stroke="#163a2e" strokeOpacity="0.05" strokeWidth="1">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 65} y1="0" x2={i * 65} y2="560" />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 70} x2="520" y2={i * 70} />
            ))}
          </g>

          {/* back tower */}
          <rect x="70" y="150" width="120" height="330" rx="10" fill="url(#bvTowerB)" />
          {/* main tower */}
          <rect x="205" y="80" width="150" height="400" rx="12" fill="url(#bvTowerA)" />
          {/* side tower */}
          <rect x="368" y="200" width="96" height="280" rx="10" fill="url(#bvTowerB)" />

          {/* windows */}
          <g fill="#f4f1e9" fillOpacity="0.16">
            {Array.from({ length: 9 }).map((_, r) =>
              Array.from({ length: 4 }).map((__, c) => (
                <rect
                  key={`mw${r}-${c}`}
                  x={222 + c * 30}
                  y={110 + r * 38}
                  width="18"
                  height="22"
                  rx="3"
                />
              )),
            )}
            {Array.from({ length: 7 }).map((_, r) =>
              Array.from({ length: 3 }).map((__, c) => (
                <rect
                  key={`bw${r}-${c}`}
                  x={86 + c * 32}
                  y={180 + r * 40}
                  width="18"
                  height="22"
                  rx="3"
                />
              )),
            )}
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 2 }).map((__, c) => (
                <rect
                  key={`sw${r}-${c}`}
                  x={384 + c * 34}
                  y={230 + r * 40}
                  width="18"
                  height="22"
                  rx="3"
                />
              )),
            )}
          </g>

          {/* crown accent on main tower */}
          <rect x="205" y="80" width="150" height="8" rx="4" fill="#1e54d6" />

          {/* wave band echoing the mark */}
          <path
            d="M0 470 C 90 440, 150 500, 260 470 S 430 440, 520 470 L 520 560 L 0 560 Z"
            fill="url(#bvWave)"
            fillOpacity="0.9"
          />
          <path
            d="M0 492 C 100 466, 170 520, 270 492 S 440 466, 520 492 L 520 560 L 0 560 Z"
            fill="#0e271f"
            fillOpacity="0.85"
          />
        </g>

        {/* hairline frame */}
        <rect
          x="0.5"
          y="0.5"
          width="519"
          height="559"
          rx="32"
          stroke="#163a2e"
          strokeOpacity="0.08"
        />
      </svg>
    </div>
  );
}
