import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame, staticFile} from 'remotion';

const CORNER_STYLE: Record<string, React.CSSProperties> = {
  tl: {top: '8%', left: '6%'},
  tr: {top: '8%', right: '6%'},
  bl: {bottom: '10%', left: '6%'},
  br: {bottom: '10%', right: '6%'},
  center: {top: '50%', left: '50%', transform: 'translate(-50%, -50%)'},
};

// A fragment of evidence on a black field, never full-screen -- rule from
// MASTER_PROMPT_V2.md: "Photos should appear as fragmented evidence cards,
// sometimes overlapping, never as a conventional slideshow."
export const EvidenceCard: React.FC<{
  src: string;
  corner: 'tl' | 'tr' | 'bl' | 'br' | 'center';
  rotateDeg: number;
  durationInFrames: number;
}> = ({src, corner, rotateDeg, durationInFrames}) => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const settle = interpolate(frame, [0, 10], [rotateDeg * 1.6, rotateDeg], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0.85],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  const positional = corner === 'center' ? CORNER_STYLE.center : CORNER_STYLE[corner];

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          ...positional,
          width: corner === 'center' ? '58%' : '42%',
          transform: `${corner === 'center' ? 'translate(-50%, -50%) ' : ''}rotate(${settle}deg) scale(${appear})`,
          opacity: appear * fadeOut,
          boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <Img
          src={staticFile(src.replace(/^\//, ''))}
          style={{width: '100%', display: 'block', objectFit: 'cover'}}
        />
      </div>
    </AbsoluteFill>
  );
};
