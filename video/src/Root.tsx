import React from 'react';
import {Composition} from 'remotion';
import {FPS, TOTAL_FRAMES} from './timeline';
import {AIGameBridgeVideo, videoSchema} from './Video';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="AIGameBridge"
    component={AIGameBridgeVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
    schema={videoSchema}
    defaultProps={{showSubtitles: true}}
  />
);
