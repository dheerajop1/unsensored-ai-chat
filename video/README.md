# AI Game Bridge — explainer video (Remotion)

A 1920×1080, 30 fps motion-graphics video for the "Minecraft ↔ Spider-Man AI Game Bridge" script,
in a dark purple neon style.

## Commands

```bash
npm install
npm run studio   # live preview / tweak in the browser
npm run render   # writes out/ai-game-bridge.mp4
```

In a container without Remotion's own Chrome, add
`--browser-executable=/path/to/chrome-headless-shell` to the render command.

## Editing

- **Timing / voice-over sync:** `src/timeline.ts` — one entry per script line. Change `seconds`
  so each scene matches your narration.
- **Subtitles:** toggle `showSubtitles` in the Studio props panel (or `--props='{"showSubtitles":false}'`).
- **Scenes:** `src/scenes/Part1-4.tsx`. Shared pieces (cards, bridge chip, wires, text) live in `src/components/`.
- **Colours / fonts:** `src/theme.ts`. Fonts are bundled in `public/fonts` (SIL Open Font License).

The game icons are original stand-ins (voxel block, web emblem), not official logos.
