import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fonts are bundled in public/fonts (all SIL Open Font License) so rendering works offline.
const FONTS: [family: string, file: string, weight: string][] = [
  ['Anton', 'Anton-Regular', '400'],
  ['Inter', 'Inter-400', '400'],
  ['Inter', 'Inter-600', '600'],
  ['Inter', 'Inter-800', '800'],
  ['JetBrains Mono', 'Mono-400', '400'],
  ['JetBrains Mono', 'Mono-700', '700'],
];
for (const [family, file, weight] of FONTS) {
  loadFont({family, url: staticFile(`fonts/${file}.woff2`), weight, format: 'woff2'});
}

export const FONT_DISPLAY = 'Anton, Impact, sans-serif';
export const FONT_BODY = 'Inter, sans-serif';
export const FONT_MONO = '"JetBrains Mono", monospace';

export const C = {
  bg: '#07010f',
  bg2: '#22073f',
  purple: '#a855f7',
  violet: '#7c3aed',
  magenta: '#d946ef',
  pink: '#f0abfc',
  text: '#f3eeff',
  muted: '#b3a6d6',
  mc: '#5bd334',
  mcDark: '#2f7d1c',
  sm: '#ff2b3a',
  smDark: '#8f0010',
  ok: '#3dff7a',
  claude: '#e07a52',
};

export const GRAD = {
  purple: 'linear-gradient(180deg, #ffffff 15%, #ecc6ff 55%, #b04cff 100%)',
  mc: 'linear-gradient(180deg, #e9ffd9 10%, #7dff4f 60%, #2f9d17 100%)',
  sm: 'linear-gradient(180deg, #ffe1e4 10%, #ff4b5a 60%, #b3000f 100%)',
  claude: 'linear-gradient(180deg, #fff1ea 10%, #f29a74 60%, #c4532c 100%)',
  pink: 'linear-gradient(180deg, #ffffff 10%, #ff9cf0 55%, #e01fd0 100%)',
};
