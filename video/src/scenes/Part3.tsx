import React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {lerp, ramp, useSp} from '../anim';
import {Check, Cross, Cursor, Gamepad, Gear, VoxelBlock, WebEmblem} from '../components/Icons';
import {At, Pill, Scene} from '../components/Layout';
import {Kinetic} from '../components/Kinetic';
import {BridgeChip} from '../components/Nodes';
import {Wire} from '../components/Wire';
import {C, FONT_BODY, FONT_DISPLAY, FONT_MONO, GRAD} from '../theme';

type S = {dur: number};

const PROMPT =
  'Build an AI Game Bridge: a Minecraft mod, a Spider-Man connector, a bridge server with rules, and a live dashboard. Make both games affect each other, in both directions.';

/** "Ye poora system banayega Claude Code. Hum Claude ko ek detailed prompt denge." */
export const ClaudeCode: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const typed = PROMPT.slice(0, Math.max(0, Math.floor((frame - 24) * 1.7)));
  const done = typed.length === PROMPT.length;
  const spinner = '|/-\\'[Math.floor(frame / 4) % 4];
  return (
    <Scene dur={dur}>
      <At x={960} y={150}>
        <Kinetic text="Claude Code banayega" size={110} accents={{0: GRAD.claude, 1: GRAD.claude}} glow="rgba(224,122,82,0.6)" />
      </At>
      <At x={960} y={590} scale={sp(8, {damping: 16, stiffness: 120})}>
        <div
          style={{
            width: 1340,
            height: 560,
            borderRadius: 24,
            background: 'rgba(12,6,22,0.95)',
            border: '2px solid rgba(255,255,255,0.18)',
            boxShadow: `0 30px 90px rgba(0,0,0,0.6), 0 0 60px ${C.claude}33`,
            overflow: 'hidden',
            fontFamily: FONT_MONO,
          }}
        >
          <div style={{height: 56, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', background: 'rgba(255,255,255,0.06)'}}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <div key={c} style={{width: 18, height: 18, borderRadius: 99, background: c}} />
            ))}
            <div style={{marginLeft: 18, color: C.muted, fontSize: 22}}>terminal — claude</div>
          </div>
          <div style={{padding: '30px 40px', fontSize: 32, lineHeight: 1.5, color: '#eee'}}>
            <div style={{color: C.claude, fontWeight: 700, fontSize: 30, marginBottom: 18}}>* Claude Code</div>
            <div>
              <span style={{color: C.claude}}>&gt; </span>
              {typed}
              {!done || frame % 20 < 10 ? <span style={{color: C.claude}}>▌</span> : null}
            </div>
            {frame > 135 ? (
              <div style={{marginTop: 26, color: C.ok}}>
                {spinner} Planning the build...
              </div>
            ) : null}
          </div>
        </div>
      </At>
      <At x={1460} y={318} scale={sp(30)} rotate={4}>
        <Pill color={C.claude} solid size={28}>
          Detailed prompt
        </Pill>
      </At>
    </Scene>
  );
};

const BarsIcon = () => (
  <svg width={110} height={90} viewBox="0 0 110 90">
    {[30, 60, 45, 80].map((h, i) => (
      <rect key={i} x={6 + i * 26} y={88 - h} width={18} height={h} rx={4} fill={['#a855f7', '#d946ef', '#7c3aed', '#c026d3'][i]} />
    ))}
  </svg>
);

const CodeIcon = () => <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 64, color: '#7c3aed'}}>{'</>'}</div>;

const PARTS: {name: string; icon: React.ReactNode}[] = [
  {name: 'Minecraft Mod', icon: <VoxelBlock size={100} />},
  {name: 'Spider-Man Connector', icon: <WebEmblem size={104} />},
  {name: 'Bridge Server', icon: <BridgeChip size={96} />},
  {name: 'Dashboard', icon: <BarsIcon />},
  {name: 'Baaki Code', icon: <CodeIcon />},
];

/** "Claude Minecraft mod, Spider-Man connector, bridge, dashboard aur baaki code khud build karega." */
export const Builds: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  return (
    <Scene dur={dur}>
      <At x={960} y={150}>
        <Kinetic text="Claude khud build karega" size={104} accents={{0: GRAD.claude}} />
      </At>
      <Wire from={{x: 150, y: 560}} to={{x: 1770, y: 560}} bend={-40} progress={ramp(frame, [10, 150])} color="#fff" opacity={0.8} />
      {PARTS.map((p, i) => {
        const start = 18 + i * 24;
        const build = ramp(frame, [start + 8, start + 38], [0, 1], Easing.linear);
        const built = build >= 1;
        return (
          <At key={p.name} x={960 + (i - 2) * 335} y={575} scale={sp(start)} rotate={lerp(sp(start), (i - 2) * 6, 0)}>
            <div
              style={{
                width: 290,
                height: 360,
                borderRadius: 28,
                background: 'linear-gradient(180deg,#ffffff,#ece6f5)',
                boxShadow: built ? `0 0 50px ${C.ok}88` : '0 20px 50px rgba(0,0,0,0.5)',
                border: built ? `4px solid ${C.ok}` : '4px solid transparent',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 22,
                padding: 20,
                position: 'relative',
              }}
            >
              <div style={{height: 120, display: 'flex', alignItems: 'center'}}>{p.icon}</div>
              <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: '#1d1030', textAlign: 'center', lineHeight: 1.15}}>{p.name}</div>
              <div style={{width: '85%', height: 12, borderRadius: 99, background: '#d9d0ea', overflow: 'hidden'}}>
                <div style={{width: `${build * 100}%`, height: '100%', background: built ? '#16c45a' : 'linear-gradient(90deg,#7c3aed,#d946ef)'}} />
              </div>
              <div style={{position: 'absolute', top: -30, right: -26, transform: `scale(${sp(start + 38)})`}}>
                <Check size={76} progress={ramp(frame, [start + 40, start + 52])} />
              </div>
            </div>
          </At>
        );
      })}
    </Scene>
  );
};

/** "Claude game nahi khelega. Claude hamare liye machine banayega." */
export const Machine: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const R = 62;
  return (
    <Scene dur={dur}>
      <div style={{position: 'absolute', left: 958, top: 180, width: 4, height: 720 * ramp(frame, [0, 30]), background: 'linear-gradient(#d946ef, transparent)'}} />
      <At x={500} y={450} scale={sp(4)}>
        <div style={{position: 'relative', opacity: 1 - ramp(frame, [R, R + 20]) * 0.5}}>
          <Gamepad width={380} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(22)})`}}>
            <Cross size={220} />
          </div>
        </div>
      </At>
      <At x={500} y={770}>
        <Kinetic text="Game nahi khelega" size={84} delay={12} gradient="linear-gradient(180deg,#fff,#b9add6)" glow="rgba(0,0,0,0)" />
      </At>
      <At x={1420} y={450} scale={sp(R)}>
        <div style={{position: 'relative', width: 420, height: 320}}>
          <div style={{position: 'absolute', left: 0, top: 10}}>
            <Gear size={250} rotation={frame * 3} color={C.purple} />
          </div>
          <div style={{position: 'absolute', left: 205, top: 120}}>
            <Gear size={180} teeth={10} rotation={-frame * 3.6 + 12} color={C.magenta} />
          </div>
        </div>
      </At>
      <At x={1420} y={770}>
        <Kinetic text="Machine banayega" size={96} delay={R + 8} gradient={GRAD.pink} glow="rgba(217,70,239,0.8)" />
      </At>
    </Scene>
  );
};

const StatusRow: React.FC<{icon: React.ReactNode; name: string; color: string; at: number}> = ({icon, name, color, at}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const ok = frame >= at;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 30,
        padding: '18px 34px',
        borderRadius: 22,
        background: 'rgba(255,255,255,0.05)',
        border: `2px solid ${ok ? C.ok : 'rgba(255,255,255,0.12)'}`,
        boxShadow: ok ? `0 0 30px ${C.ok}44` : 'none',
      }}
    >
      {icon}
      <div style={{fontFamily: FONT_DISPLAY, fontSize: 56, color: '#fff', flex: 1, textShadow: `0 0 20px ${color}`}}>{name}</div>
      {ok ? (
        <div style={{transform: `scale(${sp(at)})`, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, color: C.ok, letterSpacing: 3}}>
          <div style={{width: 22, height: 22, borderRadius: 99, background: C.ok, boxShadow: `0 0 16px ${C.ok}`}} />
          CONNECTED
        </div>
      ) : (
        <div style={{fontFamily: FONT_MONO, fontSize: 30, color: C.muted}}>connecting{'.'.repeat(1 + (Math.floor(frame / 8) % 3))}</div>
      )}
    </div>
  );
};

/** "Program open karo… Minecraft connected. Spider-Man connected. Start press karo." */
export const Dashboard: React.FC<S> = ({dur}) => {
  const frame = useCurrentFrame();
  const sp = useSp();
  const CLICK = 162;
  const move = ramp(frame, [100, 150], [0, 1], Easing.inOut(Easing.cubic));
  const cx = lerp(move, 1560, 980);
  const cy = lerp(move, 1000, 790);
  const press = frame >= CLICK && frame < CLICK + 6 ? 0.92 : 1;
  const live = frame >= CLICK;
  const ripple = ramp(frame, [CLICK, CLICK + 24], [0, 1], Easing.out(Easing.cubic));
  return (
    <Scene dur={dur}>
      <At x={960} y={545} scale={sp(0, {damping: 16, stiffness: 120})}>
        <div
          style={{
            width: 1240,
            height: 760,
            borderRadius: 34,
            background: 'linear-gradient(180deg, rgba(40,12,80,0.92), rgba(14,4,30,0.96))',
            border: `3px solid ${live ? C.ok : 'rgba(216,180,254,0.5)'}`,
            boxShadow: live ? `0 0 90px ${C.ok}66` : `0 0 70px ${C.violet}66`,
            padding: '36px 50px',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <BridgeChip size={70} />
            <div style={{fontFamily: FONT_DISPLAY, fontSize: 60, color: '#fff', flex: 1, marginLeft: 12}}>AI GAME BRIDGE</div>
            <Pill color={live ? C.ok : C.muted} size={24}>
              {live ? 'Live' : 'Offline'}
            </Pill>
          </div>
          <StatusRow icon={<VoxelBlock size={74} />} name="MINECRAFT" color={C.mc} at={40} />
          <StatusRow icon={<WebEmblem size={80} />} name="SPIDER-MAN" color={C.sm} at={78} />
          <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
            <div
              style={{
                position: 'absolute',
                width: 440,
                height: 120,
                borderRadius: 30,
                border: `4px solid ${C.ok}`,
                transform: `scale(${1 + ripple * 0.5})`,
                opacity: frame >= CLICK ? 1 - ripple : 0,
              }}
            />
            <div
              style={{
                width: 440,
                height: 120,
                borderRadius: 30,
                transform: `scale(${press})`,
                opacity: frame >= 84 ? 1 : 0.35,
                background: live ? 'linear-gradient(135deg,#16c45a,#3dff7a)' : 'linear-gradient(135deg,#7c3aed,#d946ef)',
                boxShadow: `0 0 ${live ? 70 : 40}px ${live ? C.ok : C.magenta}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
                fontFamily: FONT_DISPLAY,
                fontSize: 66,
                color: '#fff',
                letterSpacing: 4,
              }}
            >
              {live ? 'RUNNING' : '▶ START'}
            </div>
          </div>
        </div>
      </At>
      {frame >= 96 ? (
        <div style={{position: 'absolute', left: cx, top: cy, transform: `scale(${press})`}}>
          <Cursor size={76} />
        </div>
      ) : null}
    </Scene>
  );
};

const EVENTS: {dir: 'mc' | 'sm'; ev: string; act: string}[] = [
  {dir: 'mc', ev: 'player_damage', act: 'web_shooters_off'},
  {dir: 'sm', ev: 'player_died', act: 'kill_player'},
  {dir: 'mc', ev: 'fell_in_lava', act: 'screen_on_fire'},
  {dir: 'sm', ev: 'combo_x10', act: 'spawn_tnt'},
  {dir: 'mc', ev: 'creeper_boom', act: 'gravity_x2'},
];

/** "Aur dono games ek dusre ko affect karna start kar denge." */
export const Affect: React.FC<S> = ({dur}) => {
  const sp = useSp();
  return (
    <Scene dur={dur}>
      <At x={960} y={150}>
        <Kinetic text="Dono games affect karenge" size={100} />
      </At>
      <At x={960} y={590}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, width: 1400}}>
          {EVENTS.map((e, i) => {
            const p = sp(10 + i * 16, {damping: 16, stiffness: 140});
            const mc = e.dir === 'mc';
            const col = mc ? C.mc : C.sm;
            return (
              <div
                key={i}
                style={{
                  transform: `translateX(${(1 - p) * (mc ? -300 : 300)}px)`,
                  opacity: Math.min(1, p * 1.5),
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  padding: '16px 28px',
                  borderRadius: 18,
                  background: 'rgba(255,255,255,0.05)',
                  borderLeft: `8px solid ${col}`,
                  fontFamily: FONT_MONO,
                  fontSize: 34,
                  color: '#eee',
                }}
              >
                <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: '#fff', background: col, borderRadius: 10, padding: '6px 14px', minWidth: 290, textAlign: 'center'}}>
                  {mc ? 'MINECRAFT → SPIDEY' : 'SPIDEY → MINECRAFT'}
                </div>
                <span style={{color: col}}>{e.ev}</span>
                <span style={{color: C.muted}}>→</span>
                <span>{e.act}</span>
              </div>
            );
          })}
        </div>
      </At>
    </Scene>
  );
};
