import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT_BODY, FONT_DISPLAY} from '../theme';
import {VoxelBlock, WebEmblem} from './Icons';

export type Game = 'mc' | 'sm';
export const GAME = {
  mc: {name: 'MINECRAFT', color: C.mc},
  sm: {name: 'SPIDER-MAN', color: C.sm},
} as const;

/** Glass card for one of the two games. `hit` (0..1) floods it with red. */
export const GameCard: React.FC<{game: Game; glow?: number; hit?: number; overlay?: React.ReactNode}> = ({game, glow = 0, hit = 0, overlay}) => {
  const g = GAME[game];
  return (
    <div
      style={{
        position: 'relative',
        width: 380,
        height: 460,
        borderRadius: 36,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))',
        border: `3px solid ${g.color}${glow > 0.5 ? 'ff' : '99'}`,
        boxShadow: `0 0 ${40 + glow * 90}px ${g.color}${glow > 0.3 ? 'cc' : '55'}, inset 0 0 40px rgba(0,0,0,0.5)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 26,
        overflow: 'hidden',
      }}
    >
      {game === 'mc' ? <VoxelBlock size={210} /> : <WebEmblem size={220} />}
      <div style={{fontFamily: FONT_DISPLAY, fontSize: 62, color: '#fff', letterSpacing: 2, textShadow: `0 0 24px ${g.color}`}}>{g.name}</div>
      <div style={{position: 'absolute', inset: 0, background: '#ff1030', opacity: hit * 0.55, mixBlendMode: 'multiply'}} />
      {overlay}
    </div>
  );
};

/** The "AI Game Bridge" chip that sits between the games. */
export const BridgeChip: React.FC<{size?: number; energy?: number}> = ({size = 300, energy = 0}) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);
  const glow = 50 + pulse * 30 + energy * 80;
  const pins = [0.2, 0.35, 0.5, 0.65, 0.8];
  const pin = (style: React.CSSProperties) => <div style={{position: 'absolute', background: '#e9d5ff', borderRadius: 4, ...style}} />;
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      {pins.map((p) => (
        <React.Fragment key={p}>
          {pin({left: -size * 0.09, top: size * p - 6, width: size * 0.09, height: 12})}
          {pin({right: -size * 0.09, top: size * p - 6, width: size * 0.09, height: 12})}
          {pin({top: -size * 0.09, left: size * p - 6, height: size * 0.09, width: 12})}
          {pin({bottom: -size * 0.09, left: size * p - 6, height: size * 0.09, width: 12})}
        </React.Fragment>
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: size * 0.16,
          background: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)',
          border: '3px solid rgba(255,255,255,0.45)',
          boxShadow: `0 0 ${glow}px ${C.magenta}, inset 0 0 ${size * 0.15}px rgba(255,255,255,0.25)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{fontFamily: FONT_DISPLAY, fontSize: size * 0.43, lineHeight: 1, color: '#fff', textShadow: '0 0 20px #fff'}}>AI</div>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: size * 0.075, letterSpacing: size * 0.02, color: '#fbe7ff', marginTop: size * 0.03}}>GAME BRIDGE</div>
      </div>
    </div>
  );
};
