import { cn } from "@/lib/utils";

/** Isometric tile used on the splash screen (approximation of the Figma "image 66"). */
export function LogoTile({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Match Cultural"
    >
      {/* sides */}
      <polygon points="15,70 100,112 100,160 15,118" fill="#05aeef" />
      <polygon points="185,70 100,112 100,160 185,118" fill="#0390c7" />
      {/* top face */}
      <polygon points="100,28 185,70 100,112 15,70" fill="#0fa04b" />
      <polygon points="100,40 165,70 100,100 35,70" fill="#ffc20e" />
      <path d="M100 58 C 125 58 150 70 140 82 L 100 100 L 72 86 C 70 70 85 58 100 58 Z" fill="#ff6a1a" />
      {/* pin */}
      <ellipse cx="100" cy="66" rx="10" ry="4" fill="#7a3d12" opacity="0.45" />
      <path
        d="M100 66 C 92 54 86 48 86 40 a14 14 0 0 1 28 0 c0 8 -6 14 -14 26 Z"
        fill="#e30613"
        stroke="#2b1a0e"
        strokeWidth="1.5"
      />
      <circle cx="100" cy="40" r="5" fill="#ffc20e" />
      {/* wordmark on the left face */}
      <g transform="translate(18 112) skewY(26.5)">
        <text
          x="0"
          y="0"
          fill="#ffffff"
          stroke="#2b1a0e"
          strokeWidth="1.2"
          style={{ fontFamily: "var(--font-display)", fontSize: 30 }}
        >
          Match
        </text>
        <text
          x="2"
          y="22"
          fill="#a89f92"
          style={{ fontFamily: "var(--font-display)", fontSize: 20 }}
        >
          cultural
        </text>
      </g>
    </svg>
  );
}

const CULTURAL: Array<[string, string]> = [
  ["C", "#0a7a3a"],
  ["u", "#0fa04b"],
  ["l", "#0fa04b"],
  ["t", "#05aeef"],
  ["u", "#ffc20e"],
  ["r", "#ff6a1a"],
  ["a", "#ff6a1a"],
  ["l", "#ffc20e"],
];

/** "Match Cultural" colourful wordmark used on Login / SignUp. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <div
      className={cn("font-display leading-[0.9] select-none", className)}
      aria-label="Match Cultural"
      role="img"
    >
      <div className="flex items-end gap-2 text-blue">
        <span className="text-[72px]">Match</span>
        <svg viewBox="0 0 40 56" className="mb-2 h-14 w-10" aria-hidden>
          <ellipse cx="20" cy="50" rx="14" ry="5" fill="#d8ccb0" />
          <path
            d="M20 48 C 10 34 4 26 4 18 a16 16 0 0 1 32 0 c0 8 -6 16 -16 30 Z"
            fill="#e30613"
          />
          <circle cx="20" cy="18" r="6" fill="#fdf5dc" />
        </svg>
      </div>
      <div className="text-[72px]">
        {CULTURAL.map(([ch, color], i) => (
          <span key={i} style={{ color }}>
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}
