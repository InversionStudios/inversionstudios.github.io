interface WireframeMeshVisualProps {
  className?: string;
}

export function WireframeMeshVisual({
  className = 'h-full w-full',
}: WireframeMeshVisualProps) {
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
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mesh-surface" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2" />
          <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--wire)" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="86" rx="90" ry="44" fill="url(#mesh-surface)" />
      <g
        fill="none"
        stroke="var(--wire)"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.9"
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
