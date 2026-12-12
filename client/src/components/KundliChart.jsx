// North Indian (diamond) chart. `signs[h]` is the sign index (0–11) in house h+1,
// `items[h]` the labels to write in that house.
const S = 400;
const C = [200, 200];
const P1 = [100, 100]; const P2 = [300, 100]; const P3 = [300, 300]; const P4 = [100, 300];
// [centroid, inner vertex] for houses 1..12
const HOUSES = [
  [[200, 100], C], [[100, 36], P1], [[36, 100], P1], [[100, 200], C], [[36, 300], P4], [[100, 364], P4],
  [[200, 300], C], [[300, 364], P3], [[364, 300], P3], [[300, 200], C], [[364, 100], P2], [[300, 36], P2],
];
const DIAMOND = new Set([0, 3, 6, 9]);

export default function KundliChart({ signs, items, title }) {
  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox={`-2 -2 ${S + 4} ${S + 4}`} role="img" aria-label={title} style={{ width: '100%', maxWidth: 400, display: 'block' }}>
        <g fill="none" stroke="var(--gold-2)" strokeWidth="1.5" opacity=".75">
          <rect x="0" y="0" width={S} height={S} />
          <line x1="0" y1="0" x2={S} y2={S} />
          <line x1={S} y1="0" x2="0" y2={S} />
          <polygon points={`200,0 ${S},200 200,${S} 0,200`} />
        </g>
        {HOUSES.map(([[cx, cy], [vx, vy]], h) => {
          const lx = cx + 0.62 * (vx - cx);
          const ly = cy + 0.62 * (vy - cy);
          const list = items[h] || [];
          const perRow = DIAMOND.has(h) ? 3 : 2;
          const rows = [];
          for (let i = 0; i < list.length; i += perRow) rows.push(list.slice(i, i + perRow));
          const fs = DIAMOND.has(h) ? 15 : 13;
          const lh = fs + 3;
          // Move the planet block away from the sign number
          const ox = cx - 0.12 * (vx - cx);
          const oy = cy - 0.12 * (vy - cy) - ((rows.length - 1) * lh) / 2;
          return (
            <g key={h}>
              <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill="var(--muted)">{signs[h] + 1}</text>
              {rows.map((r, i) => (
                <text key={i} x={ox} y={oy + i * lh} textAnchor="middle" dominantBaseline="middle" fontSize={fs} fill="var(--text)">
                  {r.map((x, j) => (
                    <tspan key={j} fill={x.hl ? 'var(--gold-2)' : undefined} fontWeight={x.hl ? 600 : undefined}>{j ? ' ' : ''}{x.label}</tspan>
                  ))}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
      {title && <figcaption className="muted" style={{ textAlign: 'center', fontSize: 14, marginTop: 6 }}>{title}</figcaption>}
    </figure>
  );
}
