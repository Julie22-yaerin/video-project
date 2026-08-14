import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import type {Caption} from '../captions';

const Card: React.FC<{lines: string[]; size: 'normal' | 'large'}> = ({
  lines,
  size,
}) => (
  <AbsoluteFill
    style={{
      alignItems: 'center',
      justifyContent: 'center',
      padding: '10%',
    }}
  >
    <div
      style={{
        fontFamily:
          '"Helvetica Neue", Helvetica, Arial, sans-serif',
        fontWeight: 700,
        color: '#ffffff',
        textAlign: 'center',
        letterSpacing: '-0.01em',
        lineHeight: 1.15,
        fontSize: size === 'large' ? 76 : 58,
        textShadow: '0 2px 24px rgba(0,0,0,0.55)',
      }}
    >
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  </AbsoluteFill>
);

export const CaptionLayer: React.FC<{captions: Caption[]; fps: number}> = ({
  captions,
  fps,
}) => {
  return (
    <>
      {captions.map((caption) => {
        const from = Math.round(caption.start * fps);
        const durationInFrames = Math.round(caption.duration * fps);
        return (
          <Sequence
            key={`${caption.start}-${caption.lines.join('|')}`}
            from={from}
            durationInFrames={durationInFrames}
            layout="none"
          >
            <Card lines={caption.lines} size={caption.size ?? 'normal'} />
          </Sequence>
        );
      })}
    </>
  );
};
