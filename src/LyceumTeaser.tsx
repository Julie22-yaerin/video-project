import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {shots} from './shots';
import {captions} from './captions';
import {ShotLayer} from './components/ShotLayer';
import {CaptionLayer} from './components/CaptionLayer';

// Picture edit only -- deliberately silent. See README.md "Voiceover" for
// why no <Audio> track is wired up yet, and how to add one once a clean
// full-script take has been picked and trimmed.
export const LyceumTeaser: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {shots.map((shot) => (
        <ShotLayer key={`${shot.kind}-${shot.start}`} shot={shot} fps={fps} />
      ))}
      <CaptionLayer captions={captions} fps={fps} />
    </AbsoluteFill>
  );
};
