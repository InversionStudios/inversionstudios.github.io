import { useState } from 'react';

const DOLLHOUSE_SCAN_SRC = '/assets/photos/dollhouse-scan.webp';

function SweepingWireframeBackdrop() {
  const cols = 24;
  const rows = 20;

  const projectPoint = (u: number, v: number): [number, number] => {
    const leftEdge =
      230 +
      Math.sin(v * Math.PI * 2.1 - 0.35) * 145 +
      Math.cos(v * Math.PI * 1.1) * 35;
    const rightEdge = 1140 + Math.sin(v * Math.PI * 1.6) * 35;
    const baseX = leftEdge + u * (rightEdge - leftEdge);

    const waveX =
      Math.sin(u * Math.PI * 2.2 + v * 2.5) * 16 +
      Math.cos(v * Math.PI * 3.1) * 10;
    const waveY =
      Math.sin(u * Math.PI * 2.6 + v * 1.8) * 26 +
      Math.cos(u * Math.PI * 1.4 - v * 2.1) * 18;

    const x = baseX + waveX;
    const y = -20 + v * 800 + (1 - u) * 14 + waveY;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  };

  const horizontalPaths: string[] = [];
  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const pts: string[] = [];
    for (let c = 0; c <= cols * 2; c++) {
      const u = c / (cols * 2);
      const [x, y] = projectPoint(u, v);
      pts.push(`${c === 0 ? 'M' : 'L'}${x} ${y}`);
    }
    horizontalPaths.push(pts.join(' '));
  }

  const verticalPaths: string[] = [];
  for (let c = 0; c <= cols; c++) {
    const u = c / cols;
    const pts: string[] = [];
    for (let r = 0; r <= rows * 2; r++) {
      const v = r / (rows * 2);
      const [x, y] = projectPoint(u, v);
      pts.push(`${r === 0 ? 'M' : 'L'}${x} ${y}`);
    }
    verticalPaths.push(pts.join(' '));
  }

  return (
    <svg
      viewBox="0 0 1120 760"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none h-full w-full select-none"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="var(--wire)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.82"
      >
        {horizontalPaths.map((d, i) => (
          <path key={`h-${i}`} d={d} />
        ))}
        {verticalPaths.map((d, i) => (
          <path key={`v-${i}`} d={d} />
        ))}
      </g>
    </svg>
  );
}

export default function MappingSlide() {
  const [scanError, setScanError] = useState(false);

  return (
    <section
      id="3d-mapping"
      aria-labelledby="mapping-heading"
      className="screen-section section-flush seam bg-page text-ink"
    >
      <div className="wrap split-grid">
        <div className="split-left">
          <h2 id="mapping-heading" className="section-heading text-ink">
            3D scanning and mapping
          </h2>
          <p className="mt-4 max-w-[32ch] text-base font-normal leading-[1.5] text-soft">
            A new way for buyers to walk through a real estate property before
            they visit.
          </p>
          <a
            href="#how-we-work"
            className="mt-5 inline-flex min-h-[44px] items-center text-sm font-medium text-accent-ink underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base"
          >
            See how a scan fits the shoot
          </a>
        </div>

        <div className="split-right relative flex h-[min(54svh,460px)] w-full items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface md:h-full lg:min-h-[420px]">
          <div className="mapping-wire pointer-events-none absolute inset-0 opacity-70">
            <SweepingWireframeBackdrop />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,transparent_0%,var(--surface)_78%)]"
          />
          {!scanError ? (
            <img
              src={DOLLHOUSE_SCAN_SRC}
              alt="3D architectural dollhouse scan of a multi-story home"
              referrerPolicy="no-referrer"
              width={1000}
              height={1000}
              onError={() => setScanError(true)}
              className="relative z-10 h-auto max-h-[min(46svh,380px)] w-auto max-w-[86%] select-none object-contain drop-shadow-[0_26px_32px_rgba(15,23,42,0.22)]"
            />
          ) : (
            <div className="relative z-10 flex h-64 w-72 items-center justify-center rounded-2xl bg-surface-2 text-sm text-muted">
              3D Property Scan
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
