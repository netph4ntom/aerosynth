export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg className="h-full w-full" fill="none">
        <defs>
          <pattern
            id="global-ambient-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              className="stroke-border/25"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          x="-48"
          y="-48"
          width="120%"
          height="120%"
          fill="url(#global-ambient-grid)"
          className="motion-safe:animate-grid-drift"
        />
      </svg>

      <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gold-soft/50 blur-3xl motion-safe:animate-glow-breathe" />
    </div>
  );
}

