export function WireframeMeshVisual() {
  const cols = 12;
  const rows = 10;

  const projectPoint = (u: number, v: number): [number, number] => {
    const waveX = Math.sin(v * Math.PI * 1.4) * 14 + Math.cos(u * Math.PI) * 5;
    const waveY =
      Math.sin(u * Math.PI * 1.5 + 0.4) * 13 +
      Math.cos(v * Math.PI * 1.3) * 9;
    const x = 32 + u * 138 + (1 - v) * 26 + waveX;
    const y = 26 + v * 92 + u * 10 + waveY;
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
      viewBox="0 0 220 155"
      className="h-36 w-auto drop-shadow-[0_10px_12px_rgba(37,99,235,0.12)]"
      aria-hidden="true"
    >
      <g fill="none" stroke="#2B7BB9" strokeWidth="1.05" strokeLinecap="round" opacity="0.9">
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

interface IsometricGridShadowProps {
  idSuffix: string;
  shadowClass: string;
}

export function IsometricGridShadow({
  idSuffix,
  shadowClass,
}: IsometricGridShadowProps) {
  const maskId = `iso-fade-${idSuffix}`;
  const shadowGradId = `iso-shadow-${idSuffix}`;

  // Build clean isometric grid lines inside a 220x78 diamond plane
  const cx = 110;
  const cy = 39;
  const steps = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const stepX = 16;
  const stepY = 8;
  const halfSpan = 4.5;

  return (
    <div className="relative flex w-full items-center justify-center pointer-events-none select-none">
      <svg
        viewBox="0 0 220 78"
        className="h-14 w-52 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={maskId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="58%" stopColor="white" stopOpacity="0.65" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={`${maskId}-mask`}>
            <rect x="0" y="0" width="220" height="78" fill={`url(#${maskId})`} />
          </mask>
          <radialGradient id={shadowGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.28" />
            <stop offset="52%" stopColor="#0F172A" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Isometric Floor Grid */}
        <g
          mask={`url(#${maskId}-mask)`}
          stroke="#1E293B"
          strokeOpacity="0.16"
          strokeWidth="0.85"
        >
          {steps.map((k) => {
            const ox = cx + k * stepX;
            const oy = cy + k * stepY;
            return (
              <g key={k}>
                <line
                  x1={ox - halfSpan * stepX}
                  y1={oy + halfSpan * stepY}
                  x2={ox + halfSpan * stepX}
                  y2={oy - halfSpan * stepY}
                />
                <line
                  x1={cx - k * stepX - halfSpan * stepX}
                  y1={cy + k * stepY - halfSpan * stepY}
                  x2={cx - k * stepX + halfSpan * stepX}
                  y2={cy + k * stepY + halfSpan * stepY}
                />
              </g>
            );
          })}
        </g>

        {/* Soft Cast Shadow Ellipse synced with Hover Motion */}
        <ellipse
          cx={cx}
          cy={cy}
          rx="64"
          ry="19"
          fill={`url(#${shadowGradId})`}
          className={`origin-center transition-all duration-300 group-hover:scale-90 group-hover:opacity-75 ${shadowClass}`}
        />
      </svg>
    </div>
  );
}
