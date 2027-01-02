import { memo, useState } from 'react';

const DOLLHOUSE_SCAN_SRC = '/assets/photos/dollhouse-scan.webp';

const MAPPING_NOTES = [
  'Room-by-room capture',
  'A model buyers can walk',
  'A clearer view before a visit',
];

const SWEEP_COLS = 24;
const SWEEP_ROWS = 20;

function sweepProjectPoint(u: number, v: number): [number, number] {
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
}

const SWEEP_HORIZONTAL_PATHS: string[] = [];
for (let r = 0; r <= SWEEP_ROWS; r++) {
  const v = r / SWEEP_ROWS;
  const pts: string[] = [];
  for (let c = 0; c <= SWEEP_COLS * 2; c++) {
    const u = c / (SWEEP_COLS * 2);
    const [x, y] = sweepProjectPoint(u, v);
    pts.push(`${c === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  SWEEP_HORIZONTAL_PATHS.push(pts.join(' '));
}

const SWEEP_VERTICAL_PATHS: string[] = [];
for (let c = 0; c <= SWEEP_COLS; c++) {
  const u = c / SWEEP_COLS;
  const pts: string[] = [];
  for (let r = 0; r <= SWEEP_ROWS * 2; r++) {
    const v = r / (SWEEP_ROWS * 2);
    const [x, y] = sweepProjectPoint(u, v);
    pts.push(`${r === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  SWEEP_VERTICAL_PATHS.push(pts.join(' '));
}

const SweepingWireframeBackdrop = memo(function SweepingWireframeBackdrop() {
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
        {SWEEP_HORIZONTAL_PATHS.map((d, i) => (
          <path key={`h-${i}`} d={d} />
        ))}
        {SWEEP_VERTICAL_PATHS.map((d, i) => (
          <path key={`v-${i}`} d={d} />
        ))}
      </g>
    </svg>
  );
});

function MappingSlide() {
  const [scanError, setScanError] = useState(false);

  return (
    <section
      id="3d-mapping"
      aria-labelledby="mapping-heading"
      className="screen-section section-flush seam bg-page text-ink"
    >
      <div className="wrap split-grid">
        <div className="split-left">
          <p className="eyebrow mb-4">3D mapping</p>
          <h2 id="mapping-heading" className="section-heading text-ink">
            3D Scanning and Mapping
          </h2>
          <p className="mt-4 max-w-[32ch] text-base font-normal leading-[1.6] text-soft">
            A new way for buyers to walk through a real estate property before
            they visit.
          </p>

          <ul className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-sm leading-[1.45] text-soft">
            {MAPPING_NOTES.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] tracking-[0.14em] text-copper"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="h-px w-4 bg-line-strong" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#how-we-work"
            className="mt-6 inline-flex min-h-[48px] w-fit items-center rounded-full border border-line-strong px-5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            See how a scan fits the shoot
          </a>
        </div>

        <div className="split-right mapping-panel relative flex h-[min(54svh,460px)] w-full items-center justify-center overflow-hidden rounded-[1.75rem] border border-[#1c2b3f] bg-[radial-gradient(circle_at_50%_44%,rgba(59,118,168,0.4),transparent_64%),linear-gradient(180deg,#0b1626,#070f1b)] shadow-[0_28px_70px_rgba(14,22,36,0.28)] md:h-full lg:min-h-[420px]">
          <div className="mapping-wire pointer-events-none absolute inset-0 opacity-45">
            <SweepingWireframeBackdrop />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,transparent_0%,rgba(7,15,27,0.82)_78%)]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-5 h-5 w-5 rounded-tl-md border-l border-t border-[#9cc4e8]/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-5 h-5 w-5 rounded-tr-md border-r border-t border-[#9cc4e8]/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 rounded-bl-md border-b border-l border-[#9cc4e8]/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 rounded-br-md border-b border-r border-[#9cc4e8]/50"
          />

          <div className="pointer-events-none absolute left-7 top-6 z-20 inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#d6e4f2]/80 sm:left-8 sm:top-7">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#8fc0ec]"
            />
            3D property scan
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-7 top-6 z-20 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#d6e4f2]/50 sm:right-8 sm:top-7"
          >
            01
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-12 z-0 h-24 rounded-[50%] bg-[#5aa0dd]/20 blur-2xl"
          />

          {!scanError ? (
            <img
              src={DOLLHOUSE_SCAN_SRC}
              alt="3D architectural dollhouse scan of a multi-story home"
              referrerPolicy="no-referrer"
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              onError={() => setScanError(true)}
              className="relative z-10 h-auto max-h-[min(40svh,330px)] w-auto max-w-[84%] select-none object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.55)] md:max-h-[min(50svh,430px)]"
            />
          ) : (
            <div className="relative z-10 flex h-64 w-72 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-white/70">
              3D property scan
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d6e4f2]/45 sm:inline-flex"
          >
            <span className="h-px w-6 bg-[#d6e4f2]/30" />
            Walkthrough model
            <span className="h-px w-6 bg-[#d6e4f2]/30" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(MappingSlide);
