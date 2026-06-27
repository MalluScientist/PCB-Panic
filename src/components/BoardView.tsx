import { GameComponent } from "../game/components";
import { TestResult } from "../game/rules";

interface BoardViewProps {
  selectedComponents: GameComponent[];
  result: TestResult | null;
}

const boardSlots = [
  { x: 95, y: 82 },
  { x: 230, y: 72 },
  { x: 365, y: 94 },
  { x: 130, y: 205 },
  { x: 285, y: 205 },
  { x: 445, y: 195 },
  { x: 190, y: 325 },
  { x: 350, y: 315 },
  { x: 500, y: 315 },
];

export function BoardView({ selectedComponents, result }: BoardViewProps) {
  const passed = result?.passed;
  const failed = result && !result.passed;

  return (
    <div className={`rounded-md border border-emerald-800 bg-emerald-950 p-3 shadow-panel ${passed ? "animate-glow" : ""}`}>
      <svg viewBox="0 0 640 420" role="img" aria-label="Simplified PCB workbench" className="h-full min-h-[320px] w-full">
        <defs>
          <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.8" fill="#86efac" opacity="0.42" />
          </pattern>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="18" y="18" width="604" height="384" rx="16" fill="#15803d" />
        <rect x="30" y="30" width="580" height="360" rx="12" fill="url(#dots)" opacity="0.95" />
        <path d="M80 105 H520 M130 230 H480 M210 90 V340 M420 90 V340" stroke="#facc15" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
        <path d="M70 345 H560" stroke="#bbf7d0" strokeWidth="10" strokeLinecap="round" opacity="0.22" />
        <text x="52" y="60" fill="#dcfce7" fontSize="18" fontWeight="800">Almost Working Electronics Pvt. Ltd.</text>
        <text x="52" y="382" fill="#bbf7d0" fontSize="13" fontWeight="700">Click parts to populate the board. The intern does the routing.</text>

        {selectedComponents.length === 0 ? (
          <g>
            <rect x="166" y="160" width="308" height="74" rx="10" fill="#052e16" opacity="0.76" />
            <text x="205" y="190" fill="#dcfce7" fontSize="20" fontWeight="800">Empty board, maximum confidence</text>
            <text x="222" y="216" fill="#a7f3d0" fontSize="14">Add components from the library to begin.</text>
          </g>
        ) : null}

        {selectedComponents.slice(0, boardSlots.length).map((component, index) => {
          const slot = boardSlots[index];
          const isTrace = component.tags.includes("trace");
          const width = isTrace ? 115 : 104;
          const height = isTrace ? 20 : 48;
          return (
            <g key={`${component.id}-${index}`} transform={`translate(${slot.x}, ${slot.y})`}>
              <rect
                x={-width / 2}
                y={-height / 2}
                width={width}
                height={height}
                rx="8"
                fill={isTrace ? "#fcd34d" : "#e2e8f0"}
                stroke={component.tags.includes("danger") ? "#fb7185" : "#0f172a"}
                strokeWidth="3"
              />
              {!isTrace ? <circle cx={-width / 2 - 8} cy="0" r="5" fill="#fbbf24" /> : null}
              {!isTrace ? <circle cx={width / 2 + 8} cy="0" r="5" fill="#fbbf24" /> : null}
              <text x="0" y="4" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">
                {component.name.length > 17 ? `${component.name.slice(0, 16)}...` : component.name}
              </text>
            </g>
          );
        })}

        {selectedComponents.length > boardSlots.length ? (
          <text x="455" y="368" fill="#fee2e2" fontSize="14" fontWeight="800">
            +{selectedComponents.length - boardSlots.length} parts stacked under the intern's mug
          </text>
        ) : null}

        {failed ? (
          <g filter="url(#softGlow)">
            <circle cx="540" cy="96" r="20" fill="#64748b" opacity="0.72" />
            <circle cx="558" cy="74" r="16" fill="#94a3b8" opacity="0.62" />
            <circle cx="520" cy="65" r="14" fill="#475569" opacity="0.52" />
            <text x="454" y="130" fill="#fee2e2" fontSize="15" fontWeight="900">MAGIC SMOKE</text>
          </g>
        ) : null}

        {passed ? (
          <g filter="url(#softGlow)">
            <circle cx="548" cy="82" r="28" fill="#bef264" opacity="0.55" />
            <text x="476" y="92" fill="#ecfccb" fontSize="18" fontWeight="900">DRC-ish PASS</text>
          </g>
        ) : null}
      </svg>
    </div>
  );
}
