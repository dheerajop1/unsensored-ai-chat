import React from 'react';
import {AbsoluteFill, interpolate, Series, useCurrentFrame} from 'remotion';
import {z} from 'zod';
import {Background} from './components/Background';
import {FONT_BODY} from './theme';
import {sceneFrames, TIMELINE} from './timeline';

export const videoSchema = z.object({
  showSubtitles: z.boolean(),
});

const Subtitle: React.FC<{text: string; dur: number}> = ({text, dur}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [4, 12, dur - 8, dur - 2], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 34, opacity: o}}>
      <div
        style={{
          maxWidth: 1500,
          textAlign: 'center',
          fontFamily: FONT_BODY,
          fontWeight: 600,
          fontSize: 32,
          lineHeight: 1.35,
          color: '#fff',
          background: 'rgba(0,0,0,0.6)',
          padding: '10px 26px',
          borderRadius: 14,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const AIGameBridgeVideo: React.FC<z.infer<typeof videoSchema>> = ({showSubtitles}) => (
  <AbsoluteFill style={{backgroundColor: '#07010f'}}>
    <Background />
    <Series>
      {TIMELINE.map(({id, seconds, line, Comp}) => {
        const dur = sceneFrames(seconds);
        return (
          <Series.Sequence key={id} durationInFrames={dur} name={id}>
            <Comp dur={dur} />
            {showSubtitles ? <Subtitle text={line} dur={dur} /> : null}
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
