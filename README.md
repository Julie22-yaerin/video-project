# The Lyceum — Launch Video

A Remotion project that assembles the first public teaser for The Lyceum.

**Current brief:** [`MASTER_PROMPT_V2.md`](./MASTER_PROMPT_V2.md) — "I'm not
convinced," a black-field documentary argument, no face reveal. Implemented
by the `LyceumArgument` composition.

**Superseded first cut:** [`MASTER_PROMPT_V1.md`](./MASTER_PROMPT_V1.md) —
kept for reference, still renders via `LyceumTeaser` (`npm run build:v1`).

The raw footage catalog, what maps to what, and every known gap between the
brief and the actual asset dump lives in
[`footage/ASSET_MANIFEST.md`](./footage/ASSET_MANIFEST.md) — read it before
touching the timeline.

## Structure

```
footage/                  Original source media, sorted by content category
  chemistry/                Home chemistry stills
  school-academic/          Exam/textbook imagery
  learning-research/        MIT OCW / textbook screenshots
  building-product/         Evidence of independent building
  motif-system/             V2 stock clip: classroom (stand-in for conveyor/factory)
  motif-building/            V2 stock clip: hands sculpting/building
  motif-solitude/            V2 stock clip: lone silhouette at a horizon
  voiceover/                 V2 raw voiceover takes (9 mp3s, see manifest)
  flagged-review/            Tone/face conflicts with the brief(s), kept but not used
  ASSET_MANIFEST.md          Full catalog + what's missing vs. each brief
  _previews/                 Lightweight JPG contact-sheet thumbnails (V1 assets)

public/footage/, public/audio/   Web-usable copies of the same media that
                                   the Remotion compositions read from via
                                   staticFile()

src/
  segments.ts                V2 timeline: one entry per script segment,
                              each with its voiceover clip, visual beats,
                              and keyword-caption cues
  LyceumArgument.tsx           V2 root composition
  components/
    SegmentRenderer.tsx         Assembles a segment's audio + beats + keywords
    MotifShot.tsx                Full-bleed video/image with vignette, slow zoom, optional desaturation
    EvidenceCard.tsx              Fragmented, offset, non-full-screen photo card
    Keyword.tsx                   Minimal uppercase keyword typography

  shots.ts / captions.ts      V1 timeline (superseded, kept for LyceumTeaser)
  LyceumTeaser.tsx              V1 root composition
  components/ShotLayer.tsx, CaptionLayer.tsx   V1-only components

  Root.tsx / index.ts         Registers both compositions
```

## Running it

```
npm install
npm start              # opens Remotion Studio for interactive preview
npm run build            # renders out/lyceum-argument.mp4 (current cut, 1080x1920)
npm run build:v1         # renders out/lyceum-teaser.mp4 (superseded first cut)
```

## What this cut is (and isn't)

`LyceumArgument` is a **raw assembly**, not a finished video: every segment
plays its full, untrimmed voiceover clip (see "Voiceover" below), so the
current runtime is ~85s against the brief's ~52s target. It's built exactly
to the visual language in `MASTER_PROMPT_V2.md` — black field, evidence
cards, the three stock motifs, sparse uppercase keywords, increasing
claustrophobia into "The Trap" — from the footage that actually exists.
See `src/segments.ts` comments and `footage/ASSET_MANIFEST.md`'s gap
analysis for what's standing in for footage the brief asks for but that
isn't in the dump (no conveyor-belt footage, no clock).

## Voiceover

This round's asset drop included real voiceover audio for the first
time (`footage/voiceover/`, originally a zip named "giọng mới" / "new
voice") — 9 takes, one per script segment plus one near-silent throwaway
clip. **These are raw recordings, not trimmed final reads** — the 8 usable
clips total ~85s of audio, well over the ~52s the script implies, which
means each file almost certainly contains multiple takes of the same
line(s). Nothing about their content has been verified against the script
text (no ASR/audio playback available in the environment this was built
in) — the segment order in `src/segments.ts` is a best-effort guess based
on filename/recording sequence, not a transcript.

Next step for whoever finishes this edit: listen to each file in
`footage/voiceover/`, trim it down to the one clean take of its line(s),
and overwrite the same filename in both `footage/voiceover/` and
`public/audio/`. `src/segments.ts` reads segment duration straight from
each clip, so trimming a file automatically re-times its segment and every
beat/keyword offset inside it (those offsets are expressed as fractions of
the segment, not absolute seconds) — but they were placed without word-level
timing, so double check them against the trimmed audio's actual pacing.

## Remotion skills

`.claude/skills/` has the official Remotion best-practices skills vendored
in from the `remotion-dev/claude-code-plugin` marketplace plugin
(`claude plugin marketplace add remotion-dev/claude-code-plugin` +
`claude plugin install remotion@remotion`), so they're available to any
Claude Code session working in this repo without reinstalling the plugin —
plugin installs live in `~/.claude` on whatever machine/container runs
Claude Code and don't survive a fresh environment on their own.
