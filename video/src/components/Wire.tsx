import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {FONT_MONO} from '../theme';

export type Pt = {x: number; y: number};

const ctrl = (a: Pt, b: Pt, bend: number): Pt => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - bend});

export const onCurve = (a: Pt, b: Pt, bend: number, t: number): Pt => {
  const c = ctrl(a, b, bend);
  const m = 1 - t;
  return {x: m * m * a.x + 2 * m * t * c.x + t * t * b.x, y: m * m * a.y + 2 * m * t * c.y + t * t * b.y};
};

/** Glowing curved connector, drawn on from 0..1. */
export const Wire: React.FC<{from: Pt; to: Pt; bend?: number; progress: number; color?: string; width?: number; opacity?: number}> = ({
  from,
  to,
  bend = 0,
  progress,
  color = '#ffffff',
  width = 5,
  opacity = 1,
}) => {
  const c = ctrl(from, to, bend);
  const d = `M${from.x},${from.y} Q${c.x},${c.y} ${to.x},${to.y}`;
  const dash = {pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - progress};
  return (
    <AbsoluteFill style={{opacity}}>
      <svg width="100%" height="100%" style={{position: 'absolute', overflow: 'visible'}}>
        <path d={d} fill="none" stroke={color} strokeWidth={width * 4} strokeOpacity={0.25} strokeLinecap="round" style={{filter: 'blur(8px)'}} {...dash} />
        <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" {...dash} />
      </svg>
    </AbsoluteFill>
  );
};

/** A glowing message packet riding a wire at position t (hidden outside 0..1). */
export const Packet: React.FC<{from: Pt; to: Pt; bend?: number; t: number; color: string; label?: string}> = ({from, to, bend = 0, t, color, label}) => {
  if (t <= 0 || t >= 1) return null;
  const p = onCurve(from, to, bend, t);
  const o = interpolate(t, [0, 0.06, 0.94, 1], [0, 1, 1, 0]);
  return (
    <div style={{position: 'absolute', left: p.x, top: p.y, opacity: o, transform: 'translate(-50%, -50%)'}}>
      <div style={{width: 34, height: 34, borderRadius: 999, background: '#fff', boxShadow: `0 0 18px 8px ${color}, 0 0 60px 20px ${color}88`}} />
      {label ? (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 52,
            transform: 'translateX(-50%)',
            whiteSpace: 'nowrap',
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 28,
            color: '#fff',
            background: `${color}dd`,
            padding: '8px 18px',
            borderRadius: 12,
            boxShadow: `0 0 24px ${color}`,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
