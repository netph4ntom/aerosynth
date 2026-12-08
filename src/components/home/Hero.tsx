import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Container';
import type { HeroContent } from '@/types';

interface HeroProps {
  content: HeroContent;
}

const LEFT_PATHS = [
  'M0 95 H155 L205 145 H310',
  'M0 175 H125 L165 215 H275',
  'M0 265 H180 L230 215 H325',
  'M80 340 H210 L250 300 H345',
] as const;

const RIGHT_PATHS = [
  'M1200 95 H1045 L995 145 H890',
  'M1200 175 H1075 L1035 215 H925',
  'M1200 265 H1020 L970 215 H875',
  'M1120 340 H990 L950 300 H855',
] as const;

const CIRCUIT_NODES = [
  { cx: 310, cy: 145 },
  { cx: 275, cy: 215 },
  { cx: 325, cy: 215 },
  { cx: 345, cy: 300 },
  { cx: 890, cy: 145 },
  { cx: 925, cy: 215 },
  { cx: 875, cy: 215 },
  { cx: 855, cy: 300 },
] as const;

export function Hero({ content }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b-2 border-gold bg-surface/50 py-12 sm:py-16 lg:py-20">
      {/* Decorative drifting grid + animated gold circuit traces */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 420"
        fill="none"
      >
        <defs>
          <pattern
            id="hero-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              className="stroke-border/45"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          x="-40"
          y="-40"
          width="1280"
          height="500"
          fill="url(#hero-grid)"
          className="motion-safe:animate-grid-drift"
        />

        {/* Base dim circuit lines */}
        <g className="stroke-gold/30" strokeWidth="1.5" strokeLinecap="round">
          {LEFT_PATHS.map((d) => (
            <path key={`base-l-${d}`} d={d} />
          ))}
          {RIGHT_PATHS.map((d) => (
            <path key={`base-r-${d}`} d={d} />
          ))}
        </g>

        {/* Animated traveling signal pulses */}
        <g
          className="stroke-gold/90"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="24 236"
        >
          {LEFT_PATHS.map((d, index) => (
            <path
              key={`pulse-l-${d}`}
              d={d}
              className={
                index % 2 === 0
                  ? 'motion-safe:animate-circuit-flow'
                  : 'motion-safe:animate-circuit-flow-slow'
              }
            />
          ))}
          {RIGHT_PATHS.map((d, index) => (
            <path
              key={`pulse-r-${d}`}
              d={d}
              className={
                index % 2 === 0
                  ? 'motion-safe:animate-circuit-flow-slow'
                  : 'motion-safe:animate-circuit-flow'
              }
            />
          ))}
        </g>

        {/* Pulsing circuit nodes */}
        <g className="fill-gold motion-safe:animate-node-pulse">
          {CIRCUIT_NODES.map((node) => (
            <circle key={`${node.cx}-${node.cy}`} cx={node.cx} cy={node.cy} r="3.5" />
          ))}
        </g>
      </svg>

      {/* Breathing center gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-soft blur-3xl motion-safe:animate-glow-breathe sm:w-[28rem]"
      />

      <Container className="relative flex flex-col items-center text-center">
        <div className="motion-safe:animate-fade-up">
          <BrandLogo className="h-20 w-20 drop-shadow-[0_0_24px_rgba(255,194,26,0.45)] sm:h-24 sm:w-24" />
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-widest text-gold uppercase motion-safe:animate-fade-up sm:text-5xl [animation-delay:80ms]">
          {content.title}
        </h1>
        <p className="mt-2 font-display text-xs font-semibold tracking-[0.22em] text-text uppercase motion-safe:animate-fade-up sm:text-sm [animation-delay:160ms]">
          {content.subtitle}
        </p>
        <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-muted motion-safe:animate-fade-up sm:text-sm [animation-delay:240ms]">
          {content.tagline}
        </p>
      </Container>
    </section>
  );
}
