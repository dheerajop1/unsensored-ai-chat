import React from 'react';
import {Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {lerp, ramp, useSp} from '../anim';
import {RedGrid} from '../components/Background';
import {VoxelBlock, WebEmblem} from '../components/Icons';
import {At, Flash, Pill, Scene} from '../components/Layout';
import {Kinetic} from '../components/Kinetic';
import {GameCard} from '../components/Nodes';
import {C, FONT_BODY, FONT_DISPLAY, GRAD} from '../theme';

type S = {dur: number};

/** RGB-split glitch wrapper; bursts on frames where `random` says so. */
const Glitch: React.FC<{children: React.ReactNode; seed: string; intensity?: number}> = ({children, seed, intensity = 1}) => {
  const frame = useCurrentFrame();
  const on = random(`${seed}${Math.floor(frame / 3)}`) > 0.72;
  const dx = on ? (random(`${seed}dx${frame}`) - 0.5) * 40 * intensity : 0;
  const dy = on ? (random(`${seed}dy${frame}`) - 0.5) * 12 * intensity : 0;
  const layer = (x: number, hue: number): React.CSSProperties => ({
    position: 'absolute',
    inset: 0,
    transform: `translate(${x}px, ${dy}px)`,
    mixBlendMode: 'screen',
    opacity: on ? 0.8 : 0,
    filter: `hue-rotate(${hue}deg) saturate(3)`,
  });
  return (
    <div style={{position: 'relative'}}>
      <div style={layer(-dx, 160)}>{children}</div>
      <div style={layer(dx, -60)}>{children}</div>
      <div style={{position: 'relative', transform: `translateX(${dx * 0.3}px)`}}>{children}</div>
    </div>
  );
};

const PUNISHMENTS = ['GRAVITY x3', 'INVERTED CONTROLS', '10 CREEPERS SPAWN', 'WEB SHOOTERS OFF', 'RANDOM TELEPORT', 'SLOW-MO MODE', 'SCREEN UPSIDE DOWN', 'LAVA FLOOR'];
const REEL = Array.from({length: 6}, () => PUNISHMENTS).flat();
const ITEM_H = 130;

/** "AI Chaos Mode — har baar same punishment nahi; AI khud choose karega." */
export const Chaos: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const SPIN1: [number, number] = [96, 172];
  const SPIN2: [number, number] = [200, 270];
  const A = 0;
  const B = PUNISHMENTS.length * 2 + 2;
  const Cc = B + PUNISHMENTS.length * 2 + 3;
  const ease = Easing.out(Easing.cubic);
  const pos = frame < SPIN2[0] ? interpolate(frame, SPIN1, [A, B], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}) : interpolate(frame, SPIN2, [B, Cc], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const spinning = (frame >= SPIN1[0] && frame < SPIN1[1]) || (frame >= SPIN2[0] && frame < SPIN2[1]);
  const landed = frame >= SPIN1[1];
  return (
    <Scene dur={dur}>
      <RedGrid opacity={0.55} />
      <At x={960} y={250} scale={sp(4, {damping: 9, stiffness: 200})}>
        <Glitch seed="chaos">
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 190,
              lineHeight: 1,
              backgroundImage: GRAD.pink,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 0 30px rgba(217,70,239,0.85))',
              whiteSpace: 'nowrap',
            }}
          >
            AI CHAOS MODE
          </div>
        </Glitch>
      </At>
      <At x={960} y={420} scale={sp(50)}>
        <Pill color={C.sm} size={32}>
          Har baar naya punishment
        </Pill>
      </At>
      <At x={960} y={545} opacity={ramp(frame, [86, 96])}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: spinning ? C.pink : C.ok}}>
          {spinning ? `AI CHOOSING${'.'.repeat(1 + (Math.floor(frame / 6) % 3))}` : landed ? 'AI NE CHUNA:' : 'AI READY'}
        </div>
      </At>
      <At x={960} y={700} scale={sp(80)}>
        <div
          style={{
            width: 980,
            height: ITEM_H,
            overflow: 'hidden',
            borderRadius: 26,
            border: `4px solid ${spinning ? C.magenta : C.ok}`,
            background: 'rgba(10,2,20,0.92)',
            boxShadow: `0 0 60px ${spinning ? C.magenta : C.ok}88`,
            position: 'relative',
          }}
        >
          <div style={{transform: `translateY(${-pos * ITEM_H}px)`, filter: spinning ? 'blur(1.5px)' : 'none'}}>
            {REEL.map((p, i) => (
              <div key={i} style={{height: ITEM_H, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontSize: 84, color: '#fff', letterSpacing: 3}}>
                {p}
              </div>
            ))}
          </div>
        </div>
      </At>
      <At x={960} y={880}>
        {frame >= SPIN1[1] ? <Kinetic text="AI khud choose karega" size={70} delay={SPIN1[1]} gradient="linear-gradient(180deg,#fff,#cfc3ee)" /> : null}
      </At>
      <Flash at={SPIN1[1]} color={C.magenta} max={0.35} />
      <Flash at={SPIN2[1]} color={C.magenta} max={0.35} />
    </Scene>
  );
};

/** "Do completely different games ko ek connected experience mein convert." */
export const Connected: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const MERGE = 56;
  const slide = ramp(frame, [8, MERGE], [0, 1], Easing.in(Easing.cubic));
  const merged = sp(MERGE, {damping: 11, stiffness: 150});
  const ring = ramp(frame, [MERGE, MERGE + 40]);
  return (
    <Scene dur={dur}>
      {frame < MERGE ? (
        <>
          <At x={lerp(slide, 500, 860)} y={470} scale={0.8} rotate={lerp(slide, -4, 8)}>
            <GameCard game="mc" glow={slide} />
          </At>
          <At x={lerp(slide, 1420, 1060)} y={470} scale={0.8} rotate={lerp(slide, 4, -8)}>
            <GameCard game="sm" glow={slide} />
          </At>
        </>
      ) : (
        <>
          <At x={960} y={470} scale={0.6 + ring * 1.8} opacity={1 - ring}>
            <div style={{width: 600, height: 600, borderRadius: 999, border: `8px solid ${C.pink}`}} />
          </At>
          <At x={960} y={470} scale={merged}>
            <div
              style={{
                width: 720,
                height: 420,
                borderRadius: 40,
                background: 'linear-gradient(135deg, rgba(91,211,52,0.25), rgba(124,58,237,0.35) 50%, rgba(255,43,58,0.25))',
                border: '4px solid rgba(255,255,255,0.7)',
                boxShadow: `0 0 100px ${C.magenta}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 50,
              }}
            >
              <VoxelBlock size={220} />
              <div style={{fontFamily: FONT_DISPLAY, fontSize: 120, color: '#fff', textShadow: `0 0 30px ${C.magenta}`}}>+</div>
              <WebEmblem size={230} />
            </div>
          </At>
        </>
      )}
      <At x={960} y={860}>
        <Kinetic text="Ek connected experience" size={120} delay={MERGE + 12} gradient={GRAD.pink} glow="rgba(217,70,239,0.8)" />
      </At>
      <Flash at={MERGE} max={0.9} len={16} />
    </Scene>
  );
};

/** "Ab dekhte hain… kya ye actually kaam karega?" */
export const Outro: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.max(0, Math.sin((frame - 40) / 5)) * 0.04 * (frame > 40 ? 1 : 0);
  return (
    <Scene dur={dur}>
      <At x={960} y={360}>
        <Kinetic text="Ab dekhte hain..." size={80} gradient="linear-gradient(180deg,#fff,#cfc3ee)" glow="rgba(0,0,0,0)" />
      </At>
      <At x={960} y={540}>
        <Kinetic text="Kya ye actually" size={120} delay={16} />
      </At>
      <At x={960} y={730} scale={pulse}>
        <Glitch seed="outro" intensity={0.7}>
          <Kinetic text="kaam karega?" size={200} delay={30} gradient={GRAD.pink} glow="rgba(217,70,239,0.9)" />
        </Glitch>
      </At>
    </Scene>
  );
};
