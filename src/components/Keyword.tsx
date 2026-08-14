import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

// Minimal, uppercase, sharp -- only the words MASTER_PROMPT_V2.md calls out
// as emphasis-worthy get this treatment. No slide-ins, no bounce.
export const Keyword: React.FC<{word: string; durationInFrames: number}> = ({
  word,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 4, durationInFrames - 5, durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const scale = interpolate(frame, [0, durationInFrames], [1, 1.03], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          color: '#ffffff',
          fontSize: 64,
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        {word}
      </div>
    </AbsoluteFill>
  );
};
