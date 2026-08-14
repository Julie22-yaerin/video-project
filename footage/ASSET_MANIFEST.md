# Asset Manifest

Source: `video1.zip` (23 raw files, pulled via Git LFS, reviewed frame-by-frame
and sorted below before any editing started). The zip has been removed from
the repo — everything it contained now lives in the category folders below.
`footage/_previews/` holds small JPG contact-sheet frames (1 per photo, 3 per
video) so you can browse content without opening the full-size originals.

Categories match the asset groups named in `MASTER_PROMPT.md` (A–E), plus two
groups the prompt doesn't name but the raw dump contained anyway.

## B — Face-camera (`footage/face-camera/`)

The prompt calls for exactly one brief face reveal, used only for "I'm
betting the entire academic year on this." / "If I fail, I'll fail
publicly." These are the only two candidate clips — same outfit, same room,
almost certainly the same sitting.

| File | Duration | Content | Notes |
|---|---|---|---|
| `take1_smiling.MP4` (orig. `MyResultVideo.MP4`) | 5.97s | Talking head, smiling/soft delivery | Tone reads warm, not "cold/controlled" — the brief explicitly wants restraint here |
| `take2_neutral_longer.MP4` (orig. `MyResultVideo 2.MP4`) | 21.3s | Same setup, flatter/more neutral expression, much longer take | **Recommended primary source** — closer to the brief's tone; long enough to scrub for a clean, unsmiling 4–6s window |

**Caveat:** neither clip's audio has been transcribed/verified against the
script. Scrub both for the actual line reads before cutting — do not assume
either take contains a usable read of both sentences.

## C — School / academic (`footage/school-academic/`)

| File | Content |
|---|---|
| `IMG_2359.JPG` | Vietnamese exam paper (history test, multiple choice + short answer) — good for "exam-related imagery" |

**Gap:** this is the entire school category. No textbook flatlays, no
classroom, no clock, no desk-studying shot, no video of school life —
everything the 0:03–0:08 and 0:14–0:21 beats ask for ("school → classroom →
textbook → exam → school environment", "clock → notes → textbook") has to
either lean on this one exam photo + the notebook/screen images in
`learning-research/`, or be re-shot.

## D — Learning / research (`footage/learning-research/`)

| File | Content |
|---|---|
| `IMG_2328.PNG` | Screen capture of an MIT OCW calculus lecture (implicit differentiation, chalkboard) |
| `IMG_2349.HEIC` | Photo of a laptop screen playing the same/a similar MIT OCW lecture (inverse functions) |
| `IMG_2635.HEIC` | Photo of a phone/tablet showing a linear algebra textbook page (Strang-style elimination) |

Good match for "books / MIT OCW / advanced learning material / laptop /
educational content." **Gap:** no scrolling-UI footage of an actual
learning app or feed — the 0:21–0:28 "dumb-scroll" beat and its
`content → question → thinking → answer → next content` sequence has no
literal source material yet. Nothing here shows the founder physically
studying either (no hands-on-notebook or in-progress work shot).

## D (building) — Building / product (`footage/building-product/`)

Not a named category in the prompt, but the closest match to "spend the
rest of my time building" (0:34–0:40) and "independent learning/building"
(0:14–0:21).

| File | Content |
|---|---|
| `IMG_2648.JPG` | Laptop screen: a product landing page ("ScholarCritique — The Critique Council for Olympiad Minds") next to a code editor mid-edit | Strongest "building" evidence in the whole set — actual product + actual code |
| `IMG_3479.HEIC` | Laptop screen: Zoho Mail/domain setup screen (Vietnamese UI) | Weaker, more administrative; usable as a quick insert, not a hero shot |

## E — Chemistry / experimentation (`footage/chemistry/`)

| File | Content |
|---|---|
| `IMG_2041.HEIC` | Beaker, yellow reaction/precipitate, close-up |
| `IMG_2042.HEIC` | Same reaction, closer, plus a sample dish being examined |
| `IMG_2070.HEIC` | Beaker with cloudy/beige residue |
| `IMG_2181.HEIC` | Graduated beaker, cloudy precipitate settling |
| `IMG_2157.HEIC` | Blue nitrile glove holding a test strip |
| `IMG_2166.HEIC` | Handwritten lab notebook page (reaction equations, FeSO4/PAC/NaHCO3 notes) |
| `IMG_2074.HEIC` | Close selfie, founder wearing safety glasses | This is the "founder wearing safety glasses" shot the prompt names explicitly |

All stills, no video. Matches the brief's instruction to use this material
"sparingly as proof of personality, not as a chemistry tutorial" — there's
no procedural/instructional footage to accidentally over-use here, which is
good given rule 6 (no dangerous procedures in instructional detail).

## BTS / recording-process — not in the prompt's asset list (`footage/bts-recording-process/`)

| File | Duration |
|---|---|
| `IMG_3599.MOV` | 6.8s |
| `IMG_3600.MOV` | 7.6s |
| `IMG_3601.MOV` | 9.0s |
| `IMG_3602.MOV` | 12.3s |
| `IMG_3605.MOV` | 8.3s |
| `IMG_3606.MOV` | 8.0s |
| `IMG_3609.MOV` | 4.9s |

All seven are the **same static tripod shot**: a MacBook keyboard/corner on
a wood desk, with a voice-memo/screen recorder visibly running on the
laptop screen (this is almost certainly B-roll of the voiceover itself
being recorded). No school, chemistry, or face content in any of them —
they don't fill any of the A–E categories. Only real use case: a single
brief textural insert (e.g. a micro-zoom cutaway) if the edit wants a
"one person, one laptop, no crew" visual beat. Do not treat this as general
laptop/building footage — it's the same 7 near-duplicate takes of one shot.

## Flagged for review — tone conflict (`footage/flagged-review/`)

| File | Content | Why flagged |
|---|---|---|
| `IMG_2626.HEIC` | Selfie, peace sign, notebook of study notes in frame, playful expression | Directly conflicts with rule 1/2 ("Do not make the founder look childish," "Do not make the video wholesome") — kept out of the main categories rather than deleted, since it's still useful evidence of "studying," but the peace-sign framing should be cropped out or the shot skipped entirely |

## Coverage gaps against `MASTER_PROMPT.md`

Before cutting, note what this footage dump does **not** give you:

1. **No video of school/classroom life** — only one exam photo.
2. **No scrolling-app / feed UI footage** for the "dumb-scroll my way
   through school" beat (0:21–0:34) — nothing shows the actual learning
   mechanism in motion.
3. **No clock shot**, despite being called out twice in the script
   (0:08–0:14 and 0:14–0:21).
4. **No lab-in-motion video** — chemistry is stills only.
5. Face-camera footage exists but its **tone (smiling/soft) undershoots**
   the "cold, controlled" direction; `take2_neutral_longer.MP4` is the
   better of the two but still needs to be scrubbed for the right moment.

None of this blocks a first cut — the manifest above is enough to storyboard
0:00–0:21 and 0:34–0:50 — but 0:21–0:34 (the scrolling/hypothesis beat) has
no literal source material and will need either new capture (a screen
recording of the actual scrolling mechanism) or a stand-in from
`learning-research/` used more abstractly than the script implies.
