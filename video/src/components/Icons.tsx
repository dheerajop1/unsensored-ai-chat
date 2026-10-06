import React from 'react';
import {random} from 'remotion';

type P = {x: number; y: number};
const GRASS = ['#5fd23a', '#54c032', '#6ae043', '#4aae2c', '#62c93a'];
const DIRT = ['#8d5a2f', '#7b4d27', '#9a6738', '#6f4322', '#85552c'];

const cellPoly = (a: P, u: P, v: P, i: number, j: number, n: number) => {
  const pt = (s: number, t: number) => `${a.x + (u.x * s + v.x * t) / n},${a.y + (u.y * s + v.y * t) / n}`;
  return [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)].join(' ');
};

/** Original isometric voxel grass block (pixel-textured), stands in for "Minecraft". */
export const VoxelBlock: React.FC<{size?: number}> = ({size = 220}) => {
  const n = 5;
  const faces: {a: P; u: P; v: P; shade: number; kind: 'top' | 'side'}[] = [
    {a: {x: 100, y: 8}, u: {x: 90, y: 48}, v: {x: -90, y: 48}, shade: 0, kind: 'top'},
    {a: {x: 10, y: 56}, u: {x: 90, y: 48}, v: {x: 0, y: 104}, shade: 0.18, kind: 'side'},
    {a: {x: 100, y: 104}, u: {x: 90, y: -48}, v: {x: 0, y: 104}, shade: 0.36, kind: 'side'},
  ];
  return (
    <svg width={size} height={size * 1.08} viewBox="0 0 200 216" style={{overflow: 'visible'}}>
      {faces.map((f, fi) =>
        Array.from({length: n * n}, (_, k) => {
          const i = k % n;
          const j = Math.floor(k / n);
          const r = random(`vb${fi}-${k}`);
          const grass = f.kind === 'top' || j === 0 || (j === 1 && r > 0.55);
          const pal = grass ? GRASS : DIRT;
          return <polygon key={`${fi}-${k}`} points={cellPoly(f.a, f.u, f.v, i, j, n)} fill={pal[Math.floor(r * pal.length)]} stroke={pal[0]} strokeWidth={0.3} />;
        }).concat(
          <polygon
            key={`shade${fi}`}
            points={`${f.a.x},${f.a.y} ${f.a.x + f.u.x},${f.a.y + f.u.y} ${f.a.x + f.u.x + f.v.x},${f.a.y + f.u.y + f.v.y} ${f.a.x + f.v.x},${f.a.y + f.v.y}`}
            fill="#000"
            opacity={f.shade}
          />,
        ),
      )}
    </svg>
  );
};

const LEGS = ['M92 92 L62 70 L54 48', 'M90 101 L54 95 L38 80', 'M90 112 L56 124 L42 144', 'M94 121 L72 148 L68 170'];

/** Original red web emblem with a spider silhouette, stands in for "Spider-Man". */
export const WebEmblem: React.FC<{size?: number}> = ({size = 220}) => {
  const rings = [30, 55, 80];
  const spokes = Array.from({length: 12}, (_, i) => (i * Math.PI * 2) / 12);
  const poly = (r: number) => spokes.map((a) => `${100 + Math.cos(a) * r},${100 + Math.sin(a) * r}`).join(' ');
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <defs>
        <radialGradient id="webg" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#ff5a66" />
          <stop offset="70%" stopColor="#d10f22" />
          <stop offset="100%" stopColor="#7d0010" />
        </radialGradient>
      </defs>
      <circle cx={100} cy={100} r={96} fill="url(#webg)" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
      {spokes.map((a, i) => (
        <line key={i} x1={100} y1={100} x2={100 + Math.cos(a) * 96} y2={100 + Math.sin(a) * 96} stroke="#000" strokeOpacity={0.45} strokeWidth={2} />
      ))}
      {rings.map((r) => (
        <polygon key={r} points={poly(r)} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={2} />
      ))}
      <g stroke="#111" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {LEGS.map((d) => (
          <React.Fragment key={d}>
            <path d={d} />
            <path d={d} transform="translate(200 0) scale(-1 1)" />
          </React.Fragment>
        ))}
      </g>
      <circle cx={100} cy={82} r={11} fill="#111" />
      <ellipse cx={100} cy={110} rx={14} ry={22} fill="#111" />
    </svg>
  );
};

const HEART = ['.XX...XX.', 'XXXX.XXXX', 'XXXXXXXXX', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..', '...XXX...', '....X....'];

export const PixelHeart: React.FC<{size?: number; full?: boolean}> = ({size = 40, full = true}) => (
  <svg width={size} height={(size * 8) / 9} viewBox="0 0 9 8" shapeRendering="crispEdges">
    {HEART.flatMap((row, y) =>
      row.split('').map((c, x) => (c === 'X' ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={full ? (y < 2 && x % 4 === 1 ? '#ff9b9b' : '#ff2a2a') : '#3a1020'} /> : null)),
    )}
  </svg>
);

export const gearPath = (teeth: number, rOut: number, rIn: number) => {
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const w = (Math.PI * 2) / teeth;
    [
      [a, rIn],
      [a + w * 0.15, rOut],
      [a + w * 0.45, rOut],
      [a + w * 0.6, rIn],
    ].forEach(([ang, r]) => pts.push(`${Math.cos(ang) * r},${Math.sin(ang) * r}`));
  }
  return `M${pts.join(' L')} Z`;
};

export const Gear: React.FC<{size: number; teeth?: number; rotation: number; color: string}> = ({size, teeth = 12, rotation, color}) => (
  <svg width={size} height={size} viewBox="-110 -110 220 220" style={{filter: `drop-shadow(0 0 18px ${color})`}}>
    <g transform={`rotate(${rotation})`}>
      <path d={gearPath(teeth, 100, 80)} fill={color} />
      <circle r={34} fill="#14052a" />
    </g>
  </svg>
);

export const Gamepad: React.FC<{width?: number}> = ({width = 360}) => (
  <svg width={width} height={(width * 240) / 360} viewBox="0 0 360 240">
    <path
      d="M90 30 H270 C312 30 330 60 340 100 L356 170 C364 205 330 228 304 210 L262 170 H98 L56 210 C30 228 -4 205 4 170 L20 100 C30 60 48 30 90 30 Z"
      fill="#2a1450"
      stroke={'#c084fc'}
      strokeWidth={5}
    />
    <rect x={70} y={92} width={60} height={20} rx={4} fill="#c084fc" />
    <rect x={90} y={72} width={20} height={60} rx={4} fill="#c084fc" />
    {[
      [270, 78, '#ff4d6d'],
      [300, 102, '#4dd4ff'],
      [240, 102, '#ffd84d'],
      [270, 126, '#5bd334'],
    ].map(([x, y, c]) => (
      <circle key={`${x}-${y}`} cx={x as number} cy={y as number} r={13} fill={c as string} />
    ))}
  </svg>
);

export const Cursor: React.FC<{size?: number}> = ({size = 64}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.6))'}}>
    <path d="M4 2 L4 20 L9 15 L12.5 22 L15.5 20.5 L12 13.8 L19 13.8 Z" fill="#fff" stroke="#111" strokeWidth={1.4} strokeLinejoin="round" />
  </svg>
);

export const Cross: React.FC<{size?: number; color?: string}> = ({size = 160, color = '#ff2b3a'}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{filter: `drop-shadow(0 0 16px ${color})`, overflow: 'visible'}}>
    <path d="M14 14 L86 86 M86 14 L14 86" stroke={color} strokeWidth={16} strokeLinecap="round" />
  </svg>
);

export const Check: React.FC<{size?: number; color?: string; progress?: number}> = ({size = 80, color = '#3dff7a', progress = 1}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{filter: `drop-shadow(0 0 10px ${color})`}}>
    <circle cx={50} cy={50} r={46} fill={color} opacity={0.18} stroke={color} strokeWidth={5} />
    <path d="M28 52 L44 67 L74 35" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} />
  </svg>
);
