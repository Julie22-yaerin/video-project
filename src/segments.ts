// Timeline for the "I'm not convinced" cut (MASTER_PROMPT_V2.md).
//
// Segment durations are taken directly from the actual voiceover clip
// lengths in footage/voiceover/ (see footage/ASSET_MANIFEST.md) -- voice is
// the backbone, so the picture edit conforms to it, not the other way
// around. Those clips are RAW, likely multi-take recordings (total ~85s
// vs. the brief's ~52s target), so this composition is a raw assembly:
// once a human trims each clip down to the single clean line read, these
// durations (and every beat offset below, which is expressed as a
// fraction of segment duration) should be re-cut against the real word
// timing. Nothing here is synced to actual spoken words yet -- there was
// no way to transcribe/listen to the audio in the environment this was
// built in.

export type Beat =
  | {kind: 'black'; at: number; duration: number}
  | {
      kind: 'motif';
      at: number;
      duration: number;
      src: string;
      desaturate?: boolean;
      zoomFrom?: number;
      zoomTo?: number;
    }
  | {
      kind: 'card';
      at: number;
      duration: number;
      src: string;
      corner: 'tl' | 'tr' | 'bl' | 'br' | 'center';
      rotateDeg: number;
    };

export type Keyword = {at: number; duration: number; word: string};

export type Segment = {
  id: string;
  title: string;
  audio: string;
  duration: number; // seconds, from the raw voiceover clip
  beats: Beat[];
  keywords: Keyword[];
};

const IMG = {
  exam: '/footage/school-academic/IMG_2359.JPG',
  ocwBoard: '/footage/learning-research/IMG_2328.PNG',
  ocwLaptop: '/footage/learning-research/IMG_2349.jpg',
  textbook: '/footage/learning-research/IMG_2635.jpg',
  labNotes: '/footage/chemistry/IMG_2166.jpg',
  labReaction1: '/footage/chemistry/IMG_2041.jpg',
  labReaction2: '/footage/chemistry/IMG_2181.jpg',
  labGlove: '/footage/chemistry/IMG_2157.jpg',
  building: '/footage/building-product/IMG_2648.JPG',
  adminScreen: '/footage/building-product/IMG_3479.jpg',
  // NOTE: chemistry/IMG_2074.jpg (safety-glasses selfie) and
  // flagged-review/IMG_2626.jpg are deliberately NOT used anywhere in this
  // composition -- both show her face, and this brief's visual direction
  // is explicit: "No face reveal."
};

const MOTIF = {
  system: '/footage/motif-system/classroom.mp4', // stand-in: no literal conveyor/factory footage exists
  building: '/footage/motif-building/hands-sculpting.mp4',
  solitude: '/footage/motif-solitude/lone-figure-horizon.mp4',
};

export const segments: Segment[] = [
  {
    id: 'hook',
    title: 'HOOK',
    audio: '/audio/01_hook.mp3',
    duration: 10.176,
    beats: [{kind: 'black', at: 0, duration: 10.176}],
    keywords: [{at: 3.0, duration: 3.5, word: 'SCHOOL'}],
  },
  {
    id: 'the-system',
    title: 'THE SYSTEM',
    audio: '/audio/02_the-system.mp3',
    duration: 7.68,
    beats: [
      {kind: 'motif', at: 0, duration: 2.6, src: MOTIF.system, zoomFrom: 1.0, zoomTo: 1.08},
      {kind: 'card', at: 2.6, duration: 1.2, src: IMG.exam, corner: 'center', rotateDeg: -2},
      {kind: 'card', at: 3.8, duration: 1.2, src: IMG.textbook, corner: 'center', rotateDeg: 2},
      {kind: 'motif', at: 5.0, duration: 2.68, src: MOTIF.system, zoomFrom: 1.05, zoomTo: 1.15},
    ],
    keywords: [
      {at: 1.0, duration: 1.4, word: 'SAME ROOM'},
      {at: 3.2, duration: 1.4, word: 'SAME SCHEDULE'},
      {at: 5.6, duration: 1.6, word: 'SAME EXAM'},
    ],
  },
  {
    id: 'the-contradiction',
    title: 'THE CONTRADICTION',
    audio: '/audio/03_the-contradiction.mp3',
    duration: 6.312,
    beats: [
      {kind: 'motif', at: 0, duration: 2.0, src: MOTIF.system, desaturate: true, zoomFrom: 1.0, zoomTo: 1.05},
      {
        kind: 'motif',
        at: 2.0,
        duration: 3.0,
        src: MOTIF.solitude,
        desaturate: true,
        zoomFrom: 1.0,
        zoomTo: 1.1,
      },
      {kind: 'black', at: 5.0, duration: 1.312},
    ],
    keywords: [{at: 4.7, duration: 0.9, word: 'OBLIGATION'}],
  },
  {
    id: 'learning-outside-the-box',
    title: 'LEARNING OUTSIDE THE BOX',
    audio: '/audio/04_learning-outside-the-box.mp3',
    duration: 8.304,
    beats: [
      {kind: 'card', at: 0.0, duration: 0.8, src: IMG.ocwBoard, corner: 'tl', rotateDeg: -3},
      {kind: 'card', at: 0.8, duration: 0.8, src: IMG.labNotes, corner: 'tr', rotateDeg: 2},
      {kind: 'card', at: 1.6, duration: 0.8, src: IMG.textbook, corner: 'bl', rotateDeg: 1},
      {kind: 'card', at: 2.4, duration: 0.8, src: IMG.labReaction1, corner: 'br', rotateDeg: -1},
      // overlap: the last two cards stay up together for the back half of the segment
      {kind: 'card', at: 3.2, duration: 5.1, src: IMG.ocwLaptop, corner: 'tl', rotateDeg: -2},
      {kind: 'card', at: 4.0, duration: 4.3, src: IMG.labReaction2, corner: 'br', rotateDeg: 3},
    ],
    keywords: [], // none here -- rule 8, sparse text; the cards themselves carry the beat
  },
  {
    id: 'the-trap',
    title: 'THE TRAP',
    audio: '/audio/05_the-trap.mp3',
    duration: 12.528,
    beats: [
      {kind: 'motif', at: 0, duration: 4.2, src: MOTIF.solitude, zoomFrom: 1.0, zoomTo: 1.2},
      {kind: 'motif', at: 4.2, duration: 4.2, src: MOTIF.system, zoomFrom: 1.15, zoomTo: 1.35},
      {kind: 'card', at: 8.4, duration: 2.0, src: IMG.exam, corner: 'center', rotateDeg: 0},
      {kind: 'black', at: 10.4, duration: 2.128},
    ],
    keywords: [],
  },
  {
    id: 'the-question',
    title: 'THE QUESTION',
    audio: '/audio/06_the-question.mp3',
    duration: 13.872,
    beats: [{kind: 'black', at: 0, duration: 13.872}],
    // No clock footage exists in the raw dump -- standing in with the TIME
    // keyword per the brief's "emphasize only key words" list, rather than
    // faking a clock image that isn't there.
    keywords: [{at: 9.0, duration: 1.2, word: 'TIME'}],
  },
  {
    id: 'the-release',
    title: 'THE RELEASE',
    audio: '/audio/07_the-release.mp3',
    duration: 13.344,
    beats: [
      {kind: 'motif', at: 0, duration: 2.4, src: MOTIF.building, zoomFrom: 1.0, zoomTo: 1.05},
      {kind: 'card', at: 2.4, duration: 0.9, src: IMG.labReaction2, corner: 'tl', rotateDeg: 2},
      {kind: 'card', at: 3.3, duration: 0.9, src: IMG.ocwLaptop, corner: 'tr', rotateDeg: -2},
      {kind: 'motif', at: 4.2, duration: 2.4, src: MOTIF.building, zoomFrom: 1.0, zoomTo: 1.05},
      {kind: 'card', at: 6.6, duration: 0.9, src: IMG.building, corner: 'bl', rotateDeg: 1},
      {kind: 'card', at: 7.5, duration: 0.9, src: IMG.textbook, corner: 'br', rotateDeg: -1},
      {kind: 'motif', at: 8.4, duration: 2.4, src: MOTIF.building, zoomFrom: 1.0, zoomTo: 1.05},
      {kind: 'card', at: 10.8, duration: 1.2, src: IMG.adminScreen, corner: 'center', rotateDeg: 0},
      {kind: 'black', at: 12.0, duration: 1.344},
    ],
    keywords: [{at: 0.5, duration: 1.2, word: 'EDUCATION'}, {at: 9.5, duration: 1.2, word: 'SUCCESS'}],
  },
  {
    id: 'ending',
    title: 'ENDING',
    audio: '/audio/08_ending.mp3',
    duration: 12.408,
    beats: [{kind: 'black', at: 0, duration: 12.408}],
    keywords: [{at: 9.5, duration: 2.9, word: 'THE LYCEUM'}],
  },
];

export const TOTAL_DURATION_SECONDS = segments.reduce((sum, s) => sum + s.duration, 0);
