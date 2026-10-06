import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type SpringCfg = NonNullable<Parameters<typeof spring>[0]['config']>;

export const POP: Partial<SpringCfg> = {damping: 12, stiffness: 160, mass: 0.7};
export const SMOOTH: Partial<SpringCfg> = {damping: 200};
export const SLAM: Partial<SpringCfg> = {damping: 9, stiffness: 260, mass: 0.6};

/** Returns a spring factory bound to the current (sequence-relative) frame. */
export const useSp = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (delay = 0, config: Partial<SpringCfg> = POP) => spring({frame: frame - delay, fps, config});
};

export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;

export const ramp = (frame: number, input: [number, number], output: [number, number] = [0, 1], easing = Easing.inOut(Easing.cubic)) =>
  interpolate(frame, input, output, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/** Short camera-shake offset active between `start` and `end`. */
export const shake = (frame: number, start: number, end: number, amp = 18) => {
  if (frame < start || frame > end) return {x: 0, y: 0};
  const k = 1 - (frame - start) / (end - start);
  return {x: Math.sin(frame * 2.7) * amp * k, y: Math.cos(frame * 3.3) * amp * k};
};
