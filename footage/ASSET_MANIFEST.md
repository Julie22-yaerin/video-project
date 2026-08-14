# Asset Manifest

Two rounds of raw material have gone into this project:

1. `video1.zip` (23 files) — the original photo/video dump, reviewed and
   sorted for `MASTER_PROMPT_V1.md`.
2. A second drop (3 stock-footage clips + a "giọng mới" ["new voice"] zip
   of 9 voiceover takes) — added for `MASTER_PROMPT_V2.md`, the current
   brief. **Per that brief, all video from round 1 (the face-camera takes
   and the laptop-keyboard B-roll) has been removed** — V2 is explicitly
   "no face reveal," and the old video didn't fit any motif V2 asks for.
   The photos from round 1 are kept; V2 uses them as evidence-card
   material.

`footage/_previews/` holds small JPG contact-sheet frames from round 1 for
quick browsing.

## B — Face-camera — REMOVED

`footage/face-camera/` (two takes, `take1_smiling.MP4` /
`take2_neutral_longer.MP4`) and `footage/bts-recording-process/` (seven
near-identical keyboard B-roll clips) have been deleted from this repo.
V1's manifest previously documented them in detail; see git history
(`git show 584af70:` / the commit before this one) if they're needed again.

## Stock-footage motifs (new, for V2) — `footage/motif-*/`

`MASTER_PROMPT_V2.md` calls for exactly three recurring motifs. Three
clips were supplied; here's what each actually shows, and how it maps:

| Folder | File | Content | Maps to |
|---|---|---|---|
| `motif-system/` | `classroom.mp4` (3840×2160, 25fps, 11.8s) | A teacher addressing a classroom of students at desks | "Standardized system" — used in place of the brief's factory/conveyor-belt motif, which has no footage (see gap below) |
| `motif-building/` | `hands-sculpting.mp4` (3840×2160, 25fps, 9.8s) | Close-up hands working wet clay/sculpting material on a workbench | "Hands building/coding/lab work = independent learning and creation" |
| `motif-solitude/` | `lone-figure-horizon.mp4` (2160×3840 vertical, 60fps, 15.2s) | A silhouetted figure alone on a tidal flat at sunset, holding a board | "Lone person walking/running = confinement/pressure" |

**Gap:** no literal factory/conveyor-belt footage exists. `motif-system`
(classroom) is used as its stand-in throughout `src/segments.ts` — it's a
reasonable substitute (it directly matches the script's explicit
"classroom desks" beat) but it is not a conveyor belt. If that literal
shot matters, it still needs to be sourced.

## Voiceover — `footage/voiceover/` (new, for V2)

Nine MP3s arrived in a zip named "giọng mới" (new voice) — this is the
first round with any voiceover audio at all (V1 had none). Renamed here in
assumed script order based on filename/recording sequence, **not verified
by transcription** (no ASR/audio playback available in this environment):

| File | Orig. filename | Duration | Assumed segment |
|---|---|---|---|
| `01_hook.mp3` | IMG_3629.mp3 | 10.176s | HOOK |
| `02_the-system.mp3` | IMG_3630.mp3 | 7.680s | THE SYSTEM |
| `03_the-contradiction.mp3` | IMG_3634.mp3 | 6.312s | THE CONTRADICTION |
| `04_learning-outside-the-box.mp3` | IMG_3636.mp3 | 8.304s | LEARNING OUTSIDE THE BOX |
| `05_the-trap.mp3` | IMG_3638.mp3 | 12.528s | THE TRAP |
| `06_the-question.mp3` | IMG_3639.mp3 | 13.872s | THE QUESTION |
| `07_the-release.mp3` | IMG_3640.mp3 | 13.344s | THE RELEASE |
| `08_ending.mp3` | IMG_3651.mp3 | 12.408s | ENDING |
| `09_unidentified-short-clip.mp3` | IMG_3652.mp3 | 0.360s | Not used — volume analysis shows this is near-silent (-49dB mean), i.e. room tone/an empty take, not a spoken line |

**Important caveat:** these 8 real clips sum to ~84.6s, far more than the
brief's ~52s target runtime. That means they are very likely **raw,
multi-take recordings** (the founder reading each line several times
per file), not single clean reads. `src/segments.ts` currently plays each
clip in full — the composition is a **raw assembly**, not a trimmed final
cut. A human needs to listen to each file, identify the one clean take of
the intended line, trim to it, and replace the file in
`footage/voiceover/` + `public/audio/` (same filename). Segment durations
in `src/segments.ts` should shrink to match once that happens.

## C — School / academic, D — Learning/research, D (building) — Building/product, E — Chemistry

Unchanged from V1 — see below. All still images; still valid as evidence
cards for V2's "fragmented evidence, not a slideshow" treatment.

| File | Content |
|---|---|
| `school-academic/IMG_2359.JPG` | Vietnamese exam paper |
| `learning-research/IMG_2328.PNG` | MIT OCW lecture screen capture (chalkboard) |
| `learning-research/IMG_2349.jpg` | Laptop playing an MIT OCW lecture |
| `learning-research/IMG_2635.jpg` | Photo of a linear-algebra textbook page |
| `building-product/IMG_2648.JPG` | Laptop: product landing page + code editor |
| `building-product/IMG_3479.jpg` | Laptop: Zoho Mail/domain setup screen |
| `chemistry/IMG_2041.jpg`, `IMG_2042.jpg`, `IMG_2070.jpg`, `IMG_2181.jpg` | Beaker/reaction stills |
| `chemistry/IMG_2157.jpg` | Gloved hand holding a test strip |
| `chemistry/IMG_2166.jpg` | Handwritten lab notebook page |

## Deliberately excluded from V2 (face visible)

* `chemistry/IMG_2074.jpg` — close selfie in safety glasses. Kept in the
  folder (still a valid V1 "chemistry personality" asset), but **not used
  anywhere in `src/segments.ts`** — V2's rule is explicit: "No face
  reveal."
* `flagged-review/IMG_2626.jpg` — casual peace-sign selfie, already
  flagged in V1 for tone; doubly excluded now for the same face-reveal
  rule.

## Coverage gaps against `MASTER_PROMPT_V2.md`

1. **No conveyor-belt/factory footage** — classroom stock footage stands
   in; see above.
2. **No literal "empty corridor" / "door closing" footage** for The Trap —
   `src/segments.ts` reuses the classroom and lone-figure motifs at a
   tighter crop instead.
3. **No clock footage or image** anywhere in either asset drop, despite
   being named three times in the script (The System, The Contradiction,
   The Question). The Question segment uses a `TIME` keyword card instead
   of a literal clock.
4. **Voiceover is unverified and untrimmed** — see the table above. This
   is the single most important gap to close before this is a finished
   cut, since duration/pacing of the whole video depends on it.
