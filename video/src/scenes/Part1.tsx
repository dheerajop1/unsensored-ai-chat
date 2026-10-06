import React from 'react';
import {useCurrentFrame} from 'remotion';
import {lerp, ramp, useSp} from '../anim';
import {At, Pill, Scene} from '../components/Layout';
import {Kinetic} from '../components/Kinetic';
import {Cross} from '../components/Icons';
import {BridgeChip, GameCard} from '../components/Nodes';
import {Wire} from '../components/Wire';
import {C, FONT_DISPLAY, GRAD} from '../theme';

type S = {dur: number};

/** "Aaj hum Minecraft aur Spider-Man ko ek saath connect karne wale hain." */
export const Intro: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const l = sp(4);
  const r = sp(12);
  const plus = sp(58);
  return (
    <Scene dur={dur}>
      <Wire from={{x: 440, y: 580}} to={{x: 1480, y: 580}} bend={-90} progress={ramp(frame, [34, 66])} color={C.pink} />
      <At x={lerp(l, -320, 440)} y={580} rotate={lerp(l, -14, 0)}>
        <GameCard game="mc" glow={ramp(frame, [60, 75])} />
      </At>
      <At x={lerp(r, 2240, 1480)} y={580} rotate={lerp(r, 14, 0)}>
        <GameCard game="sm" glow={ramp(frame, [60, 75])} />
      </At>
      <At x={960} y={580} scale={plus}>
        <div
          style={{
            width: 130,
            height: 130,
            borderRadius: 999,
            background: 'linear-gradient(135deg,#7c3aed,#d946ef)',
            boxShadow: `0 0 60px ${C.magenta}`,
            color: '#fff',
            fontFamily: FONT_DISPLAY,
            fontSize: 110,
            lineHeight: '124px',
            textAlign: 'center',
          }}
        >
          +
        </div>
      </At>
      <At x={960} y={170}>
        <Kinetic text="Ek saath connect!" size={110} delay={50} />
      </At>
    </Scene>
  );
};

/** "Normally, ye dono games ek dusre ko bilkul nahi jaante." */
export const Strangers: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const apart = sp(4, {damping: 200});
  const x = sp(18);
  const q = (d: number) => sp(d);
  const bob = (o: number) => Math.sin((frame + o) / 9) * 10;
  const flicker = frame % 7 < 4 ? 1 : 0.35;
  return (
    <Scene dur={dur}>
      <Wire from={{x: 600, y: 600}} to={{x: 880, y: 600}} progress={1} color={C.pink} opacity={0.5 * flicker} />
      <Wire from={{x: 1040, y: 600}} to={{x: 1320, y: 600}} progress={1} color={C.pink} opacity={0.5 * flicker} />
      <At x={lerp(apart, 440, 380)} y={600} rotate={lerp(apart, 0, -7)}>
        <GameCard game="mc" />
      </At>
      <At x={lerp(apart, 1480, 1540)} y={600} rotate={lerp(apart, 0, 7)}>
        <GameCard game="sm" />
      </At>
      <At x={960} y={600} scale={x} rotate={lerp(x, -90, 0)}>
        <Cross size={130} />
      </At>
      <At x={560} y={330 + bob(0)} scale={q(14)} rotate={-10}>
        <div style={{fontFamily: FONT_DISPLAY, fontSize: 130, color: C.mc, textShadow: `0 0 30px ${C.mc}`}}>?</div>
      </At>
      <At x={1360} y={330 + bob(20)} scale={q(24)} rotate={10}>
        <div style={{fontFamily: FONT_DISPLAY, fontSize: 130, color: C.sm, textShadow: `0 0 30px ${C.sm}`}}>?</div>
      </At>
      <At x={960} y={170}>
        <Kinetic text="Ek dusre ko nahi jaante" size={96} delay={22} />
      </At>
    </Scene>
  );
};

/** "Isliye hum inke beech banayenge ek chhota sa program — AI Game Bridge." */
export const BridgeReveal: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const chip = sp(10, {damping: 10, stiffness: 140, mass: 0.8});
  const ring = ramp(frame, [10, 40], [0, 1]);
  const wires = ramp(frame, [30, 62]);
  const pill = sp(62);
  return (
    <Scene dur={dur}>
      <Wire from={{x: 440, y: 470}} to={{x: 780, y: 470}} bend={50} progress={wires} color={C.mc} />
      <Wire from={{x: 1480, y: 470}} to={{x: 1140, y: 470}} bend={50} progress={wires} color={C.sm} />
      <At x={300} y={470} scale={0.68}>
        <GameCard game="mc" glow={wires} />
      </At>
      <At x={1620} y={470} scale={0.68}>
        <GameCard game="sm" glow={wires} />
      </At>
      <At x={960} y={470} scale={0.6 + ring * 2.2} opacity={1 - ring}>
        <div style={{width: 300, height: 300, borderRadius: 999, border: `6px solid ${C.pink}`}} />
      </At>
      <At x={960} y={470} scale={chip}>
        <BridgeChip size={300} energy={1 - ring} />
      </At>
      <At x={960} y={160} scale={pill}>
        <Pill color={C.pink}>Ek chhota sa program</Pill>
      </At>
      <At x={960} y={855}>
        <Kinetic text="AI Game Bridge" size={150} delay={40} gradient={GRAD.pink} glow="rgba(217,70,239,0.8)" />
      </At>
    </Scene>
  );
};

/** "Simple language mein samjho." */
export const Simple: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const bar = ramp(frame, [14, 34]);
  return (
    <Scene dur={dur}>
      <At x={960} y={520}>
        <div style={{position: 'relative'}}>
          <div
            style={{
              position: 'absolute',
              left: '-3%',
              top: '58%',
              height: '30%',
              width: `${bar * 106}%`,
              background: 'linear-gradient(90deg,#7c3aed,#d946ef)',
              borderRadius: 12,
              opacity: 0.75,
              transform: 'rotate(-1.5deg)',
            }}
          />
          <div style={{position: 'relative'}}>
            <Kinetic text="Simple language" size={190} stagger={6} />
          </div>
        </div>
      </At>
      <At x={960} y={735}>
        <Kinetic text="mein samjho" size={110} delay={14} gradient="linear-gradient(180deg,#fff,#cfc3ee)" />
      </At>
    </Scene>
  );
};
