import React from 'react';
import {Composition} from 'remotion';
import {LyceumTeaser} from './LyceumTeaser';
import {TOTAL_DURATION_SECONDS as V1_DURATION} from './shots';
import {LyceumArgument} from './LyceumArgument';
import {TOTAL_DURATION_SECONDS as V2_DURATION} from './segments';

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Current cut -- see MASTER_PROMPT_V2.md */}
      <Composition
        id="LyceumArgument"
        component={LyceumArgument}
        durationInFrames={Math.round(V2_DURATION * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      {/* Superseded first cut -- see MASTER_PROMPT.md. Kept for reference. */}
      <Composition
        id="LyceumTeaser"
        component={LyceumTeaser}
        durationInFrames={Math.round(V1_DURATION * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
