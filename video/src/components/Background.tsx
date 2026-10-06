import React, {useMemo} from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../theme';

const LINK_DIST = 240;

/** Dark purple backdrop with a drifting neon constellation, like the reference clips. */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const dots = useMemo(
    () =>
      Array.from({length: 46}, (_, i) => ({
        x: random(`x${i}`) * width,
        y: random(`y${i}`) * height,
        r: 2 + random(`r${i}`) * 3.5,
        p: random(`p${i}`) * Math.PI * 2,
      })),
    [width, height],
  );
  const pts = dots.map((d) => ({
    ...d,
    x: d.x + Math.sin(frame / 70 + d.p) * 30,
    y: d.y + Math.cos(frame / 90 + d.p) * 24,
  }));
  const links: {a: (typeof pts)[number]; b: (typeof pts)[number]; o: number}[] = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (d < LINK_DIST) links.push({a: pts[i], b: pts[j], o: 1 - d / LINK_DIST});
    }
  }
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.bg2} 0%, ${C.bg} 72%)`}}>
      <svg width={width} height={height} style={{position: 'absolute'}}>
        {links.map((l, i) => (
          <line key={i} x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} stroke={C.purple} strokeOpacity={0.28 * l.o} strokeWidth={1.5} />
        ))}
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill={C.magenta}
            opacity={0.45 + 0.55 * Math.abs(Math.sin(frame / 22 + p.p))}
            style={{filter: `drop-shadow(0 0 6px ${C.magenta})`}}
          />
        ))}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.65) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Red perspective grid overlay (RM_3 style) for the "danger" scenes. */
export const RedGrid: React.FC<{opacity?: number}> = ({opacity = 1}) => {
  const frame = useCurrentFrame();
  const grid = (flip: boolean): React.CSSProperties => ({
    position: 'absolute',
    left: '-50%',
    width: '200%',
    height: '60%',
    [flip ? 'top' : 'bottom']: 0,
    backgroundImage:
      'linear-gradient(rgba(255,40,60,0.55) 2px, transparent 2px), linear-gradient(90deg, rgba(255,40,60,0.55) 2px, transparent 2px)',
    backgroundSize: '90px 90px',
    backgroundPosition: `0 ${(frame * 2) % 90}px`,
    transform: `perspective(700px) rotateX(${flip ? -62 : 62}deg)`,
    transformOrigin: flip ? 'top' : 'bottom',
    maskImage: `linear-gradient(${flip ? 'to bottom' : 'to top'}, black 10%, transparent 90%)`,
  });
  return (
    <AbsoluteFill style={{opacity, background: 'radial-gradient(ellipse at center, rgba(120,0,15,0.85) 0%, rgba(10,0,2,0.96) 70%)'}}>
      <div style={grid(false)} />
      <div style={grid(true)} />
    </AbsoluteFill>
  );
};
