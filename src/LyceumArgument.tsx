import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {segments} from './segments';
import {SegmentRenderer} from './components/SegmentRenderer';

// "I'm not convinced" -- the V2 cut, per MASTER_PROMPT_V2.md. Black-field
// documentary argument, no face reveal, voice as the only continuous
// through-line. This is a RAW assembly: every segment plays its full
// unedited voiceover clip (see segments.ts header for why), so pacing here
// is a starting point for trimming, not a finished cut.
export const LyceumArgument: React.FC = () => {
  const {fps} = useVideoConfig();
  let cursor = 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {segments.map((segment) => {
        const from = Math.round(cursor * fps);
        cursor += segment.duration;
        return <SegmentRenderer key={segment.id} segment={segment} from={from} fps={fps} />;
      })}
    </AbsoluteFill>
  );
};
