import React from 'react';
import {BridgeReveal, Intro, Simple, Strangers} from './scenes/Part1';
import {DamageExample, DeathExample, Flow, Summary, TwoWay} from './scenes/Part2';
import {Affect, Builds, ClaudeCode, Dashboard, Machine} from './scenes/Part3';
import {Chaos, Connected, Outro} from './scenes/Part4';

export const FPS = 30;

/**
 * One entry per script beat. To sync with a voice-over, change `seconds`
 * so each scene matches how long you take to say its line.
 */
export const TIMELINE: {id: string; seconds: number; line: string; Comp: React.FC<{dur: number}>}[] = [
  {id: 'intro', seconds: 5, Comp: Intro, line: 'So guys, aaj hum Minecraft aur Spider-Man ko ek saath connect karne wale hain.'},
  {id: 'strangers', seconds: 4, Comp: Strangers, line: 'Normally, ye dono games ek dusre ko bilkul nahi jaante.'},
  {id: 'bridge', seconds: 5, Comp: BridgeReveal, line: 'Isliye hum inke beech banayenge ek chhota sa program — AI Game Bridge.'},
  {id: 'simple', seconds: 2.5, Comp: Simple, line: 'Simple language mein samjho.'},
  {id: 'flow', seconds: 10, Comp: Flow, line: 'Minecraft mein kuch hota hai, Minecraft bridge ko message bhejta hai. Bridge use samajhta hai, aur Spider-Man mein action trigger kar deta hai.'},
  {id: 'damage', seconds: 12, Comp: DamageExample, line: 'Agar mujhe Minecraft mein damage laga… Minecraft bolega — player ko damage laga hai. Bridge rule check karega… aur Spider-Man mein punishment activate ho jayegi.'},
  {id: 'twoway', seconds: 5, Comp: TwoWay, line: 'Aur ye sirf one-way nahi hai. Spider-Man bhi Minecraft ko message bhej sakta hai.'},
  {id: 'death', seconds: 8, Comp: DeathExample, line: 'Spider-Man mein main mar gaya… to bridge Minecraft ko bol sakta hai ki yahan bhi player ko kill kar do.'},
  {id: 'summary', seconds: 6, Comp: Summary, line: 'To basically: Minecraft → Bridge → Spider-Man, aur Spider-Man → Bridge → Minecraft.'},
  {id: 'claude', seconds: 6, Comp: ClaudeCode, line: 'Aur ye poora system banayega Claude Code. Hum Claude ko ek detailed prompt denge.'},
  {id: 'builds', seconds: 7, Comp: Builds, line: 'Claude Minecraft mod, Spider-Man connector, bridge, dashboard aur baaki code khud build karega.'},
  {id: 'machine', seconds: 5, Comp: Machine, line: 'Claude game nahi khelega. Claude hamare liye machine banayega.'},
  {id: 'dashboard', seconds: 8, Comp: Dashboard, line: 'Uske baad bas program open karo… Minecraft — connected. Spider-Man — connected. Start press karo.'},
  {id: 'affect', seconds: 4.5, Comp: Affect, line: 'Aur dono games ek dusre ko affect karna start kar denge.'},
  {id: 'chaos', seconds: 10, Comp: Chaos, line: 'Baad mein hum AI Chaos Mode bhi add kar sakte hain — har baar same punishment nahi, AI khud choose karega next crazy action.'},
  {id: 'connected', seconds: 6, Comp: Connected, line: 'Basically, hum do completely different games ko ek connected experience mein convert karne wale hain.'},
  {id: 'outro', seconds: 4.5, Comp: Outro, line: 'Ab dekhte hain… kya ye actually kaam karega?'},
];

export const sceneFrames = (seconds: number) => Math.round(seconds * FPS);
export const TOTAL_FRAMES = TIMELINE.reduce((n, s) => n + sceneFrames(s.seconds), 0);
