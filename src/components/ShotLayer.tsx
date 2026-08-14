import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
  staticFile,
} from 'remotion';
import type {Shot} from '../shots';

const PAN_PIXELS = 60;

const PannedImage: React.FC<{src: string; pan?: 'up' | 'down' | 'none'}> = ({
  src,
  pan = 'none',
}) => {
  const frame = useCurrentFrame();
  const direction = pan === 'up' ? -1 : pan === 'down' ? 1 : 0;
  const translateY = interpolate(frame, [0, 90], [0, direction * PAN_PIXELS], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
      <Img
        src={staticFile(src.replace(/^\//, ''))}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translateY(${translateY}px) scale(1.08)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const ShotLayer: React.FC<{shot: Shot; fps: number}> = ({shot, fps}) => {
  const from = Math.round(shot.start * fps);
  const durationInFrames = Math.round(shot.duration * fps);

  return (
    <Sequence from={from} durationInFrames={durationInFrames} layout="none">
      {shot.kind === 'black' && (
        <AbsoluteFill style={{backgroundColor: '#000'}} />
      )}
      {shot.kind === 'image' && (
        <PannedImage src={shot.src} pan={shot.pan} />
      )}
      {shot.kind === 'video' && (
        <AbsoluteFill style={{backgroundColor: '#000'}}>
          <OffthreadVideo
            src={staticFile(shot.src.replace(/^\//, ''))}
            startFrom={Math.round((shot.trimStart ?? 0) * fps)}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
            muted
          />
        </AbsoluteFill>
      )}
    </Sequence>
  );
};
