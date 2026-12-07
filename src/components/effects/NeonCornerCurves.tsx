'use client';

/**
 * Neon curves for the main page — top-left + bottom-right.
 * Sits behind content; compact size.
 */
export function NeonCornerCurves() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Top left */}
      <div className="main-neon-shape main-neon-shape--tl">
        <svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible">
          <path
            d="M 240 0 C 240 90 170 160 80 185 C 45 195 15 202 0 205"
            stroke="#12b76a"
            strokeWidth="8"
            fill="none"
            className="main-neon-bloom"
            strokeLinecap="round"
          />
          <path
            d="M 240 0 C 240 90 170 160 80 185 C 45 195 15 202 0 205"
            stroke="#12b76a"
            strokeWidth="3"
            fill="none"
            className="main-neon-mid"
            strokeLinecap="round"
          />
          <path
            d="M 240 0 C 240 90 170 160 80 185 C 45 195 15 202 0 205"
            stroke="#b8ffd4"
            strokeWidth="1.15"
            fill="none"
            className="main-neon-core"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Bottom right */}
      <div className="main-neon-shape main-neon-shape--br">
        <svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible">
          <path
            d="M 40 280 C 40 190 110 120 200 95 C 235 85 265 78 280 75"
            stroke="#12b76a"
            strokeWidth="8"
            fill="none"
            className="main-neon-bloom"
            strokeLinecap="round"
          />
          <path
            d="M 40 280 C 40 190 110 120 200 95 C 235 85 265 78 280 75"
            stroke="#12b76a"
            strokeWidth="3"
            fill="none"
            className="main-neon-mid"
            strokeLinecap="round"
          />
          <path
            d="M 40 280 C 40 190 110 120 200 95 C 235 85 265 78 280 75"
            stroke="#b8ffd4"
            strokeWidth="1.15"
            fill="none"
            className="main-neon-core"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default NeonCornerCurves;
