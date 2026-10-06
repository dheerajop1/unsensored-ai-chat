import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {lerp, ramp, shake, SLAM, useSp} from '../anim';
import {RedGrid} from '../components/Background';
import {Check, PixelHeart, VoxelBlock, WebEmblem} from '../components/Icons';
import {At, Flash, Pill, Scene} from '../components/Layout';
import {Kinetic} from '../components/Kinetic';
import {BridgeChip, GameCard} from '../components/Nodes';
import {Packet, Pt, Wire} from '../components/Wire';
import {C, FONT_BODY, FONT_DISPLAY, FONT_MONO, GRAD} from '../theme';

type S = {dur: number};

const Y = 480;
const MC_X = 330;
const SM_X = 1590;
const W1: [Pt, Pt] = [{x: 460, y: Y}, {x: 820, y: Y}];
const W2: [Pt, Pt] = [{x: 1100, y: Y}, {x: 1460, y: Y}];
const BEND = 70;

/** Minecraft card — wire — Bridge chip — wire — Spider-Man card. */
const Triad: React.FC<{draw?: number; mcGlow?: number; smGlow?: number; mcHit?: number; smHit?: number; energy?: number; mcOverlay?: React.ReactNode; smOverlay?: React.ReactNode}> = ({
  draw = 1,
  mcGlow = 0,
  smGlow = 0,
  mcHit = 0,
  smHit = 0,
  energy = 0,
  mcOverlay,
  smOverlay,
}) => (
  <>
    <Wire from={W1[0]} to={W1[1]} bend={BEND} progress={draw} color={C.pink} opacity={0.55} width={4} />
    <Wire from={W2[0]} to={W2[1]} bend={BEND} progress={draw} color={C.pink} opacity={0.55} width={4} />
    <At x={MC_X} y={Y} scale={0.64 * (1 + mcGlow * 0.06)}>
      <GameCard game="mc" glow={mcGlow} hit={mcHit} overlay={mcOverlay} />
    </At>
    <At x={960} y={Y} scale={1 + energy * 0.06}>
      <BridgeChip size={240} energy={energy} />
    </At>
    <At x={SM_X} y={Y} scale={0.64 * (1 + smGlow * 0.06)}>
      <GameCard game="sm" glow={smGlow} hit={smHit} overlay={smOverlay} />
    </At>
  </>
);

/** Shows `text` only while frame is inside [from, to). */
const Phase: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [from, from + 1, to - 6, to], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return frame >= from && frame < to ? <div style={{opacity: o}}>{children}</div> : null;
};

const Stamp: React.FC<{text: string; color: string; at: number; size?: number; rotate?: number}> = ({text, color, at, size = 64, rotate = -12}) => {
  const sp = useSp();
  const p = sp(at, SLAM);
  const frame = useCurrentFrame();
  if (frame < at) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 5,
      }}
    >
      <div
        style={{
          transform: `scale(${lerp(p, 3, 1)}) rotate(${rotate}deg)`,
          opacity: Math.min(1, p * 2),
          fontFamily: FONT_DISPLAY,
          fontSize: size,
          lineHeight: 1.05,
          textAlign: 'center',
          color: '#fff',
          background: color,
          border: '6px solid #fff',
          borderRadius: 14,
          padding: '10px 22px',
          boxShadow: `0 0 50px ${color}`,
          maxWidth: 340,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Minecraft → message → Bridge understands → Spider-Man action. */
export const Flow: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const step = frame < 110 ? 0 : frame < 190 ? 1 : 2;
  const steps = ['1 · Event', '2 · Samjho', '3 · Action'];
  const t1 = ramp(frame, [50, 105], [0, 1], (x) => x);
  const t2 = ramp(frame, [190, 240], [0, 1], (x) => x);
  const thinking = frame >= 105 && frame < 195;
  return (
    <Scene dur={dur}>
      <Triad
        draw={ramp(frame, [0, 30])}
        mcGlow={ramp(frame, [12, 22]) * (1 - ramp(frame, [60, 80]))}
        energy={thinking ? 0.6 + 0.4 * Math.sin(frame / 3) : 0}
        smGlow={ramp(frame, [240, 248])}
      />
      {thinking ? (
        <At x={960} y={Y} rotate={frame * 3}>
          <div style={{width: 340, height: 340, borderRadius: 999, border: `4px dashed ${C.pink}`, opacity: 0.8}} />
        </At>
      ) : null}
      <Packet from={W1[0]} to={W1[1]} bend={BEND} t={t1} color={C.mc} label="MESSAGE" />
      <Packet from={W2[0]} to={W2[1]} bend={BEND} t={t2} color={C.sm} label="ACTION" />
      <At x={MC_X} y={740} scale={sp(14)}>
        <Pill color={C.mc}>Kuch hota hai</Pill>
      </At>
      <At x={960} y={740} scale={sp(115)}>
        <Pill color={C.pink}>Samajhta hai</Pill>
      </At>
      <At x={SM_X} y={740} scale={sp(242)}>
        <Pill color={C.sm}>Action trigger!</Pill>
      </At>
      <At x={960} y={150}>
        <div style={{display: 'flex', gap: 28}}>
          {steps.map((s, i) => (
            <div key={s} style={{transform: `scale(${i === step ? 1.12 : 0.92})`, opacity: i === step ? 1 : 0.4}}>
              <Pill color={i === step ? C.magenta : C.muted} solid={i === step} size={32}>
                {s}
              </Pill>
            </div>
          ))}
        </div>
      </At>
    </Scene>
  );
};

const HEARTS = 10;

/** Damage in Minecraft → message → rule check → punishment in Spider-Man. */
export const DamageExample: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const HIT = 25;
  const lost = frame < HIT ? 0 : Math.min(4, Math.floor((frame - HIT) / 3) + 1);
  const json = '{ "event": "player_damage" }';
  const typed = json.slice(0, Math.max(0, Math.floor((frame - 70) * 1.1)));
  const t1 = ramp(frame, [140, 185], [0, 1], (x) => x);
  const t2 = ramp(frame, [250, 290], [0, 1], (x) => x);
  const PUNISH = 292;
  const s1 = shake(frame, HIT, HIT + 16);
  const s2 = shake(frame, PUNISH, PUNISH + 18, 24);
  const rule = sp(190);
  return (
    <Scene dur={dur} shakeX={s1.x + s2.x} shakeY={s1.y + s2.y}>
      <Triad
        mcHit={ramp(frame, [HIT, HIT + 3]) * (1 - ramp(frame, [HIT + 10, HIT + 30]))}
        mcGlow={ramp(frame, [130, 140]) * (1 - ramp(frame, [170, 185]))}
        energy={frame > 185 && frame < 255 ? 0.7 + 0.3 * Math.sin(frame / 3) : 0}
        smHit={ramp(frame, [PUNISH, PUNISH + 4])}
        smGlow={ramp(frame, [PUNISH, PUNISH + 4])}
        mcOverlay={<Stamp text="DAMAGE!" color={C.sm} at={HIT + 2} size={84} />}
        smOverlay={<Stamp text="PUNISHMENT ACTIVATED" color={C.sm} at={PUNISH} size={58} />}
      />
      <At x={MC_X} y={215}>
        <div style={{display: 'flex', gap: 6}}>
          {Array.from({length: HEARTS}, (_, i) => {
            const gone = i >= HEARTS - lost;
            return (
              <div key={i} style={{transform: `translateY(${gone ? Math.sin(frame) * 3 : 0}px)`}}>
                <PixelHeart size={40} full={!gone} />
              </div>
            );
          })}
        </div>
      </At>
      <At x={MC_X} y={790} scale={sp(66)}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            color: '#d9ffcf',
            background: 'rgba(10,30,8,0.9)',
            border: `2px solid ${C.mc}`,
            borderRadius: 16,
            padding: '18px 24px',
            minWidth: 470,
            boxShadow: `0 0 30px ${C.mc}55`,
          }}
        >
          <div style={{fontSize: 20, color: C.mc, marginBottom: 6, fontWeight: 700}}>MINECRAFT SAYS:</div>
          {typed}
          <span style={{opacity: frame % 20 < 10 ? 1 : 0}}>▌</span>
        </div>
      </At>
      <Packet from={W1[0]} to={W1[1]} bend={BEND} t={t1} color={C.mc} label="player_damage" />
      <Packet from={W2[0]} to={W2[1]} bend={BEND} t={t2} color={C.sm} label="punish!" />
      <At x={960} y={800} scale={rule}>
        <div
          style={{
            fontFamily: FONT_BODY,
            color: '#fff',
            background: 'rgba(30,8,60,0.92)',
            border: `2px solid ${C.pink}`,
            borderRadius: 20,
            padding: '20px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            boxShadow: `0 0 40px ${C.magenta}66`,
          }}
        >
          <div>
            <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 4, color: C.pink}}>RULE CHECK</div>
            <div style={{fontFamily: FONT_MONO, fontSize: 30, marginTop: 8}}>
              <span style={{color: C.mc}}>IF</span> player_damage
              <br />
              <span style={{color: C.sm}}>THEN</span> punishment
            </div>
          </div>
          <Check size={84} progress={ramp(frame, [225, 245])} />
        </div>
      </At>
      <At x={960} y={150}>
        <Phase from={60} to={185}>
          <Kinetic text="Minecraft bolega..." size={92} delay={60} gradient={GRAD.mc} glow="rgba(91,211,52,0.6)" />
        </Phase>
        <Phase from={185} to={285}>
          <Kinetic text="Bridge rule check karega" size={92} delay={185} />
        </Phase>
        <Phase from={285} to={dur + 1}>
          <Kinetic text="Punishment activate!" size={92} delay={285} gradient={GRAD.sm} glow="rgba(255,43,58,0.7)" />
        </Phase>
      </At>
      <Flash at={HIT} color={C.sm} max={0.45} />
      <Flash at={PUNISH} color={C.sm} max={0.5} />
    </Scene>
  );
};

/** "Ye sirf one-way nahi hai." */
export const TwoWay: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const TURN = 62;
  const top: [Pt, Pt] = [{x: 720, y: 450}, {x: 1200, y: 450}];
  const bot: [Pt, Pt] = [{x: 1200, y: 640}, {x: 720, y: 640}];
  const loop = (start: number, len = 40) => (frame < start ? -1 : ((frame - start) % len) / len);
  const strike = ramp(frame, [TURN - 14, TURN - 2]);
  return (
    <Scene dur={dur}>
      <At x={520} y={545} scale={sp(0)}>
        <VoxelBlock size={230} />
      </At>
      <At x={1400} y={545} scale={sp(6)}>
        <WebEmblem size={240} />
      </At>
      <Wire from={top[0]} to={top[1]} bend={60} progress={ramp(frame, [10, 34])} color={C.mc} />
      <Packet from={top[0]} to={top[1]} bend={60} t={loop(34)} color={C.mc} />
      <Wire from={bot[0]} to={bot[1]} bend={-60} progress={ramp(frame, [TURN, TURN + 24])} color={C.sm} />
      <Packet from={bot[0]} to={bot[1]} bend={-60} t={loop(TURN + 24)} color={C.sm} />
      <At x={960} y={170}>
        <Phase from={0} to={TURN + 6}>
          <div style={{position: 'relative'}}>
            <Kinetic text="Sirf one-way?" size={110} />
            <div style={{position: 'absolute', left: '-2%', top: '52%', height: 12, width: `${strike * 104}%`, background: C.sm, boxShadow: `0 0 20px ${C.sm}`, borderRadius: 6}} />
          </div>
        </Phase>
        <Phase from={TURN + 6} to={dur + 1}>
          <Kinetic text="Nahi! Two-way" size={120} delay={TURN + 6} gradient={GRAD.pink} accents={{0: GRAD.sm}} />
        </Phase>
      </At>
      <At x={960} y={860} scale={sp(TURN + 30)}>
        <Pill color={C.sm}>Spider-Man bhi message bhejega</Pill>
      </At>
    </Scene>
  );
};

/** Spider-Man death → Bridge → kill the player in Minecraft. */
export const DeathExample: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const DIE = 14;
  const KILL = 178;
  const t1 = ramp(frame, [60, 105], [1, 0], (x) => x);
  const t2 = ramp(frame, [132, 176], [1, 0], (x) => x);
  const s1 = shake(frame, DIE, DIE + 16);
  const s2 = shake(frame, KILL, KILL + 18, 24);
  return (
    <Scene dur={dur} shakeX={s1.x + s2.x} shakeY={s1.y + s2.y}>
      <RedGrid opacity={0.9} />
      <Triad
        smHit={ramp(frame, [DIE, DIE + 4])}
        smGlow={ramp(frame, [DIE, DIE + 4]) * (1 - ramp(frame, [50, 70]))}
        energy={frame > 105 && frame < 135 ? 1 : 0}
        mcHit={ramp(frame, [KILL, KILL + 4])}
        mcGlow={ramp(frame, [KILL, KILL + 4])}
        smOverlay={<Stamp text="YOU DIED" color="#111" at={DIE} size={78} rotate={-8} />}
        mcOverlay={<Stamp text="PLAYER KILLED" color={C.sm} at={KILL} size={62} rotate={10} />}
      />
      <Packet from={W2[0]} to={W2[1]} bend={BEND} t={t1} color={C.sm} label="player_died" />
      <Packet from={W1[0]} to={W1[1]} bend={BEND} t={t2} color={C.sm} label="kill_player" />
      <At x={960} y={150}>
        <Phase from={0} to={120}>
          <Kinetic text="Spider-Man mein mar gaya..." size={92} delay={6} gradient={GRAD.sm} glow="rgba(255,43,58,0.7)" />
        </Phase>
        <Phase from={120} to={dur + 1}>
          <Kinetic text="Minecraft mein bhi kill!" size={92} delay={120} gradient={GRAD.sm} glow="rgba(255,43,58,0.7)" />
        </Phase>
      </At>
      <Flash at={DIE} color={C.sm} max={0.5} />
      <Flash at={KILL} color={C.sm} max={0.5} />
    </Scene>
  );
};

const Arrow: React.FC<{color: string}> = ({color}) => (
  <svg width={180} height={60} viewBox="0 0 180 60" style={{filter: `drop-shadow(0 0 12px ${color})`}}>
    <path d="M6 30 H160 M136 10 L164 30 L136 50" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Minecraft → Bridge → Spider-Man and back. */
export const Summary: React.FC<S> = ({dur}) => {
  const sp = useSp();
  const row = (items: React.ReactNode[], start: number, color: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
      {items.map((it, i) => (
        <div key={i} style={{transform: `scale(${sp(start + i * 7)})`}}>
          {i % 2 === 1 ? <Arrow color={color} /> : it}
        </div>
      ))}
    </div>
  );
  const label = (node: React.ReactNode, text: string) => (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      {node}
      <div style={{fontFamily: FONT_DISPLAY, fontSize: 34, color: '#fff', letterSpacing: 2}}>{text}</div>
    </div>
  );
  const mc = label(<VoxelBlock size={130} />, 'MINECRAFT');
  const sm = label(<WebEmblem size={140} />, 'SPIDER-MAN');
  const br = label(<BridgeChip size={130} />, 'BRIDGE');
  return (
    <Scene dur={dur}>
      <At x={960} y={150}>
        <Kinetic text="To basically" size={110} />
      </At>
      <At x={960} y={430}>
        {row([mc, null, br, null, sm], 10, C.mc)}
      </At>
      <At x={960} y={770}>
        {row([sm, null, br, null, mc], 85, C.sm)}
      </At>
    </Scene>
  );
};
