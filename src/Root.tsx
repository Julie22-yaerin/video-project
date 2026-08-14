import React from 'react';
import {Composition} from 'remotion';
import {LyceumTeaser} from './LyceumTeaser';
import {TOTAL_DURATION_SECONDS} from './shots';

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LyceumTeaser"
      component={LyceumTeaser}
      durationInFrames={Math.round(TOTAL_DURATION_SECONDS * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
