import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import type {Segment} from '../segments';
import {MotifShot} from './MotifShot';
import {EvidenceCard} from './EvidenceCard';
import {Keyword} from './Keyword';

export const SegmentRenderer: React.FC<{segment: Segment; from: number; fps: number}> = ({
  segment,
  from,
  fps,
}) => {
  const durationInFrames = Math.round(segment.duration * fps);

  return (
    <Sequence from={from} durationInFrames={durationInFrames} layout="none">
      <AbsoluteFill style={{backgroundColor: '#000'}}>
        <Audio src={staticFile(segment.audio.replace(/^\//, ''))} />
        {segment.beats.map((beat, i) => {
          const beatFrom = Math.round(beat.at * fps);
          const beatDuration = Math.round(beat.duration * fps);
          return (
            <Sequence key={i} from={beatFrom} durationInFrames={beatDuration} layout="none">
              {beat.kind === 'black' && <AbsoluteFill style={{backgroundColor: '#000'}} />}
              {beat.kind === 'motif' && (
                <MotifShot
                  src={beat.src}
                  durationInFrames={beatDuration}
                  desaturate={beat.desaturate}
                  zoomFrom={beat.zoomFrom}
                  zoomTo={beat.zoomTo}
                />
              )}
              {beat.kind === 'card' && (
                <EvidenceCard
                  src={beat.src}
                  corner={beat.corner}
                  rotateDeg={beat.rotateDeg}
                  durationInFrames={beatDuration}
                />
              )}
            </Sequence>
          );
        })}
        {segment.keywords.map((kw, i) => {
          const kwFrom = Math.round(kw.at * fps);
          const kwDuration = Math.round(kw.duration * fps);
          return (
            <Sequence key={i} from={kwFrom} durationInFrames={kwDuration} layout="none">
              <Keyword word={kw.word} durationInFrames={kwDuration} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </Sequence>
  );
};
