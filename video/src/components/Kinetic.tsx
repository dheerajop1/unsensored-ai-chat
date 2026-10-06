import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_DISPLAY, GRAD} from '../theme';

type Props = {
  text: string;
  size?: number;
  delay?: number;
  stagger?: number;
  gradient?: string;
  /** word index -> gradient override */
  accents?: Record<number, string>;
  glow?: string;
  maxWidth?: number;
};

/** Word-by-word pop-in headline in a bold condensed face with neon glow. */
export const Kinetic: React.FC<Props> = ({text, size = 120, delay = 0, stagger = 4, gradient = GRAD.purple, accents = {}, glow = 'rgba(168,85,247,0.7)', maxWidth = 1700}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.26, maxWidth, width: 'max-content'}}>
      {text.split(' ').map((w, i) => {
        const p = spring({frame: frame - delay - i * stagger, fps, config: {damping: 12, stiffness: 170, mass: 0.6}});
        return (
          <span
            key={i}
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: size,
              lineHeight: 1.08,
              textTransform: 'uppercase',
              display: 'inline-block',
              whiteSpace: 'nowrap',
              transform: `translateY(${(1 - p) * size * 0.6}px) scale(${0.6 + 0.4 * p})`,
              opacity: Math.min(1, Math.max(0, p * 1.5)),
              backgroundImage: accents[i] ?? gradient,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: `drop-shadow(0 0 ${size * 0.16}px ${glow})`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
