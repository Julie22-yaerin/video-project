import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, useCurrentFrame, staticFile} from 'remotion';

const isVideo = (src: string) => /\.(mp4|mov)$/i.test(src);

export const MotifShot: React.FC<{
  src: string;
  durationInFrames: number;
  desaturate?: boolean;
  zoomFrom?: number;
  zoomTo?: number;
}> = ({src, durationInFrames, desaturate, zoomFrom = 1, zoomTo = 1}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          filter: desaturate ? 'grayscale(0.7) contrast(1.05) brightness(0.85)' : undefined,
        }}
      >
        {isVideo(src) ? (
          <OffthreadVideo
            src={staticFile(src.replace(/^\//, ''))}
            muted
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        ) : (
          <Img
            src={staticFile(src.replace(/^\//, ''))}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        )}
      </AbsoluteFill>
      {/* keep the frame mostly black -- a vignette, not a full-bleed poster */}
      <AbsoluteFill
        style={{
          boxShadow: 'inset 0 0 min(22vw, 22vh) min(10vw, 10vh) rgba(0,0,0,0.9)',
        }}
      />
    </AbsoluteFill>
  );
};
