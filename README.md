# The Lyceum — Launch Video

A Remotion project that assembles the first public teaser for The Lyceum.
The editorial brief lives in [`MASTER_PROMPT.md`](./MASTER_PROMPT.md); the
raw footage catalog and its gaps live in
[`footage/ASSET_MANIFEST.md`](./footage/ASSET_MANIFEST.md).

## Structure

```
footage/                  Original source media, sorted by content category
  face-camera/             B — the one face-cam reveal (two takes)
  chemistry/                E — home chemistry stills
  school-academic/          C — exam/textbook imagery
  learning-research/        D — MIT OCW / textbook screenshots
  building-product/         D — evidence of independent building
  bts-recording-process/    Not in the brief's A–E list; likely contains
                             the raw voiceover audio, see "Voiceover" below
  flagged-review/           Tone conflicts with the brief, kept but not used
  ASSET_MANIFEST.md         Full catalog + what's missing vs. the brief
  _previews/                Lightweight JPG contact-sheet thumbnails

public/footage/            Web-usable copies of the same media (HEIC
                            converted to JPG) that the Remotion composition
                            actually reads from via staticFile()

src/
  shots.ts                 The visual timeline: one entry per hard cut,
                            with TODOs marking beats standing in for
                            footage that doesn't exist yet
  captions.ts               Typography cue timings (kept deliberately sparse)
  LyceumTeaser.tsx           Root composition
  Root.tsx / index.ts        Remotion registration boilerplate
  components/
    ShotLayer.tsx             Renders a black frame / panned image / video
    CaptionLayer.tsx           Renders the typography cards
```

## Running it

```
npm install
npm start            # opens Remotion Studio for interactive preview
npm run build         # renders out/lyceum-teaser.mp4 (1080x1920, 50s)
```

## What this cut is (and isn't)

This is a **silent picture edit** that follows the beat sheet in
`MASTER_PROMPT.md` almost exactly, built entirely from the footage that
exists today. It is a starting point for trimming, not a finished video —
see the TODO comments in `src/shots.ts` and the gap analysis at the bottom
of `footage/ASSET_MANIFEST.md` for what's standing in for footage that was
requested in the brief but isn't in the raw dump (no clock shot, no
classroom/gate video, no literal scrolling-app capture).

## Voiceover

No isolated, clean voiceover audio file was found in the raw footage dump.
Two candidate sources exist, and neither has been transcribed or verified
against the script in this pass (no audio playback/ASR available in this
environment):

1. `footage/bts-recording-process/*.MOV` — seven near-identical static
   shots of a laptop keyboard, each with a non-silent audio track. These
   are almost certainly recordings of the voiceover session itself (the
   laptop screen shows an active recording indicator), but which take (if
   any) has a clean, mistake-free read of the full script is unverified.
2. `footage/face-camera/*.MP4` — the two face-cam takes carry their own
   synced audio, which may already contain usable reads of the two lines
   spoken on camera ("I'm betting the entire academic year on this" / "If
   I fail, I'll fail publicly").

Next step for whoever finishes this edit: listen to both sources, pick (or
splice together) the cleanest full-script take, export it as
`public/audio/voiceover.mp3`, and add one line to `LyceumTeaser.tsx`:

```tsx
import {Audio, staticFile} from 'remotion';
// ...
<Audio src={staticFile('audio/voiceover.mp3')} />
```

Then re-time `src/shots.ts` and `src/captions.ts` against the actual spoken
timing — the current numbers come straight from the brief's beat sheet, not
from a transcript.
