// Architectural orbital astrolabe reticle for subpage heroes.
// Driven continuously by startIdle() via [data-idle="orbit"] with zero JS overhead.
export function OrbitalAstrolabe({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-20 h-20 sm:w-28 sm:h-28 shrink-0 pointer-events-none select-none ${className}`}
    >
      {/* Outer Ecliptic Meridian Ring (clockwise) */}
      <svg
        viewBox="0 0 120 120"
        data-idle="orbit"
        data-idle-dur="24"
        className="w-full h-full text-[#D6A94F]"
        fill="none"
      >
        <circle
          cx="60"
          cy="60"
          r="54"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <path
          d="M 60 6 A 54 54 0 0 1 114 60"
          stroke="currentColor"
          strokeOpacity="0.72"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M 60 114 A 54 54 0 0 1 6 60"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="60" cy="6" r="2.6" fill="#E8C574" />
        <circle cx="6" cy="60" r="2" fill="currentColor" fillOpacity="0.7" />
      </svg>

      {/* Inner Inclined Meridian Arc (counter-clockwise) */}
      <svg
        viewBox="0 0 120 120"
        data-idle="orbit"
        data-idle-dir="ccw"
        data-idle-dur="16"
        className="absolute inset-0 w-full h-full text-[#E8C574]"
        fill="none"
      >
        <ellipse
          cx="60"
          cy="60"
          rx="42"
          ry="20"
          transform="rotate(-28 60 60)"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle cx="96" cy="40" r="2.4" fill="currentColor" />
      </svg>

      {/* Center Compass Axis */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45 bg-[#D6A94F]"
      />
    </div>
  );
}
