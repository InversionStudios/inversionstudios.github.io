import { useState } from 'react';
import { motion } from 'motion/react';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

const DOLLHOUSE_SCAN_SRC = '/assets/photos/dollhouse-scan.png';

function SweepingWireframeBackdrop() {
  const cols = 24;
  const rows = 20;

  // Map normalized (u, v) in [0..1] into an organic S-curve terrain ribbon matching Our_creations_fe0c8b2b.png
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
      className="h-full w-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#2775BA"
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
      className="relative w-full min-h-[640px] lg:min-h-[760px] bg-white text-[#111111] overflow-hidden"
    >
      {/* Sweeping Blue 3D Wireframe Surface Behind the Right Side */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: STUDIO_EASE }}
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[82%]"
      >
        <SweepingWireframeBackdrop />
      </motion.div>

      {/* Subtle Left White Readability Gradient Over Wireframe Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/85 via-[28%] to-transparent to-[48%]"
      />

      {/* Foreground Content & Hovering 3D Dollhouse Scan */}
      <div className="relative z-20 mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-24">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: STUDIO_EASE }}
          className="max-w-md lg:self-start lg:pt-10 shrink-0"
        >
          <h2
            id="mapping-heading"
            className="text-[clamp(1.75rem,2.7vw,2.45rem)] font-medium tracking-[-0.02em] leading-[1.15] text-[#111111] text-balance"
          >
            3D scanning and mapping
          </h2>
          <p className="mt-3 max-w-[30ch] text-[15px] font-normal leading-[1.48] text-[#222222] sm:text-base">
            A new way for buyers to walk through a real estate property before
            they visit
          </p>
        </motion.div>

        {/* Right 3D Dollhouse Model */}
        <div className="flex flex-1 flex-col items-center justify-center lg:items-end lg:pr-6">
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: STUDIO_EASE }}
            className="relative flex flex-col items-center"
          >
            <div className="perspective-float-3">
              {!scanError ? (
                <img
                  src={DOLLHOUSE_SCAN_SRC}
                  alt="3D architectural dollhouse scan of a multi-story home"
                  referrerPolicy="no-referrer"
                  onError={() => setScanError(true)}
                  className="w-[330px] sm:w-[460px] lg:w-[560px] xl:w-[620px] h-auto object-contain select-none drop-shadow-[0_26px_32px_rgba(15,23,42,0.22)]"
                />
              ) : (
                <div className="flex h-72 w-80 items-center justify-center rounded-2xl bg-slate-100 text-sm text-slate-500">
                  3D Property Scan
                </div>
              )}
            </div>

            {/* Subtle Ground Shadow Synced With Float */}
            <div
              aria-hidden="true"
              className="perspective-shadow-3 -mt-3 h-5 w-60 sm:w-72 rounded-full bg-slate-900/20 blur-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
