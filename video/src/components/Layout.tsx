import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT_BODY} from '../theme';

/** Absolutely positions children centred on (x, y). */
export const At: React.FC<{x: number; y: number; scale?: number; rotate?: number; opacity?: number; children: React.ReactNode; z?: number}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  opacity = 1,
  children,
  z,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotate}deg)`,
      opacity,
      zIndex: z,
    }}
  >
    {children}
  </div>
);

/** Fades a scene in/out and adds a slow push-in so nothing ever sits still. */
export const Scene: React.FC<{dur: number; children: React.ReactNode; shakeX?: number; shakeY?: number}> = ({dur, children, shakeX = 0, shakeY = 0}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8, dur - 8, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const zoom = interpolate(frame, [0, dur], [1, 1.04]);
  return (
    <AbsoluteFill style={{opacity, transform: `translate(${shakeX}px, ${shakeY}px) scale(${zoom})`}}>{children}</AbsoluteFill>
  );
};

export const Pill: React.FC<{children: React.ReactNode; color?: string; size?: number; solid?: boolean}> = ({children, color = C.purple, size = 30, solid}) => (
  <div
    style={{
      fontFamily: FONT_BODY,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: size * 0.12,
      textTransform: 'uppercase',
      color: solid ? '#fff' : color,
      background: solid ? color : `${color}22`,
      border: `2px solid ${color}`,
      borderRadius: 999,
      padding: `${size * 0.35}px ${size * 0.9}px`,
      whiteSpace: 'nowrap',
      boxShadow: `0 0 ${size}px ${color}66`,
    }}
  >
    {children}
  </div>
);

export const Flash: React.FC<{at: number; color?: string; len?: number; max?: number}> = ({at, color = '#fff', len = 14, max = 0.8}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at, at + 2, at + len], [0, max, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};
