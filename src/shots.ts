// The visual timeline for the 50s teaser, one entry per hard cut.
// `start`/`duration` are in seconds. Kept as seconds (not frames) so the
// numbers are directly comparable to the beat sheet in MASTER_PROMPT.md.
//
// Coverage gaps (see footage/ASSET_MANIFEST.md): there is no clock shot,
// no classroom/gate video, and no literal scrolling-app footage. Beats that
// stand in for missing material are marked TODO below — swap the `src` for
// real footage as it becomes available instead of re-timing the cut.

export type Shot =
  | {kind: 'black'; start: number; duration: number}
  | {
      kind: 'image';
      start: number;
      duration: number;
      src: string;
      pan?: 'up' | 'down' | 'none';
    }
  | {
      kind: 'video';
      start: number;
      duration: number;
      src: string;
      trimStart?: number; // seconds into the source clip to start reading from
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
  goggles: '/footage/chemistry/IMG_2074.jpg',
  building: '/footage/building-product/IMG_2648.JPG',
  adminScreen: '/footage/building-product/IMG_3479.jpg',
};

const VIDEO = {
  faceTake2: '/footage/face-camera/take2_neutral_longer.MP4',
  deskProcess: '/footage/bts-recording-process/IMG_3602.MOV',
};

export const shots: Shot[] = [
  // 0:00-0:03 -- STOP
  {kind: 'black', start: 0, duration: 1.2},
  {kind: 'image', start: 1.2, duration: 1.8, src: IMG.exam}, // hard cut on "so I'm going to beat it"

  // 0:03-0:08 -- "I'm not dropping out / homeschooling / staying in the system"
  // TODO: no gate/classroom video exists yet -- these are academic stills standing in for it.
  {kind: 'image', start: 3.0, duration: 1.0, src: IMG.exam},
  {kind: 'image', start: 4.0, duration: 1.0, src: IMG.labNotes}, // notebook reads as "textbook"
  {kind: 'image', start: 5.0, duration: 1.0, src: IMG.ocwBoard}, // chalkboard reads as "classroom"
  {kind: 'image', start: 6.0, duration: 1.0, src: IMG.ocwLaptop},
  {kind: 'image', start: 7.0, duration: 1.0, src: IMG.exam},

  // 0:08-0:14 -- "if school wants my time... it's going to have to earn it"
  // TODO: no clock footage exists -- notebook/desk stills stand in for "clock -> textbook -> desk".
  {kind: 'image', start: 8.0, duration: 2.5, src: IMG.labNotes, pan: 'up'},
  {kind: 'image', start: 10.5, duration: 1.5, src: IMG.textbook},
  {kind: 'black', start: 12.0, duration: 0.4}, // the hard cut on "fucking earn it"
  {kind: 'image', start: 12.4, duration: 1.6, src: IMG.exam}, // strong close-up per the brief's "restraint, not an explosion"

  // 0:14-0:21 -- "done proving I can memorize shit" -> "I want those hours back"
  {kind: 'image', start: 14.0, duration: 1.2, src: IMG.labNotes},
  {kind: 'image', start: 15.2, duration: 1.2, src: IMG.exam},
  {kind: 'image', start: 16.4, duration: 1.2, src: IMG.textbook},
  {kind: 'image', start: 17.6, duration: 1.7, src: IMG.building}, // the pivot: school -> building
  {kind: 'image', start: 19.3, duration: 1.7, src: IMG.labReaction1},

  // 0:21-0:28 -- "trying something ridiculous" / DUMB-SCROLL MY WAY THROUGH SCHOOL
  // TODO: no real scrolling/feed-UI capture exists. These beats fake a scroll via
  // vertical pan on the learning stills until real screen-recorded footage exists.
  {kind: 'black', start: 21.0, duration: 0.6},
  {kind: 'image', start: 21.6, duration: 1.4, src: IMG.ocwBoard, pan: 'up'}, // DUMB-SCROLL card sits over this
  {kind: 'image', start: 23.0, duration: 1.5, src: IMG.textbook, pan: 'up'},
  {kind: 'image', start: 24.5, duration: 1.5, src: IMG.ocwLaptop, pan: 'up'},
  {kind: 'image', start: 26.0, duration: 2.0, src: IMG.ocwBoard, pan: 'down'},

  // 0:28-0:34 -- "not because scrolling is smarter" / the hypothesis
  {kind: 'image', start: 28.0, duration: 1.8, src: IMG.textbook, pan: 'up'},
  {kind: 'image', start: 29.8, duration: 2.0, src: IMG.ocwLaptop, pan: 'down'},
  {kind: 'image', start: 31.8, duration: 2.2, src: IMG.ocwBoard, pan: 'up'},

  // 0:34-0:40 -- fastest montage: exam -> GPA -> laptop -> chemistry -> notebook -> building -> research -> OCW
  {kind: 'image', start: 34.0, duration: 0.75, src: IMG.exam},
  {kind: 'image', start: 34.75, duration: 0.75, src: IMG.adminScreen},
  {kind: 'image', start: 35.5, duration: 0.75, src: IMG.building},
  {kind: 'image', start: 36.25, duration: 0.75, src: IMG.labReaction2},
  {kind: 'image', start: 37.0, duration: 0.75, src: IMG.labNotes},
  {kind: 'image', start: 37.75, duration: 0.75, src: IMG.building},
  {kind: 'image', start: 38.5, duration: 0.75, src: IMG.textbook},
  {kind: 'image', start: 39.25, duration: 0.75, src: IMG.ocwBoard},

  // 0:40-0:46 -- THE face moment. One shot, held, no cutaways.
  // TODO: this clip has not been scrubbed for the exact line reads -- verify
  // "I'm betting the entire academic year on this" / "If I fail, I'll fail
  // publicly" land inside this 6s trim window before finishing the cut.
  {kind: 'video', start: 40.0, duration: 6.0, src: VIDEO.faceTake2, trimStart: 2.0},

  // 0:46-0:50 -- hard cut to black, the final hook, the final frame.
  {kind: 'black', start: 46.0, duration: 0.6},
  {kind: 'black', start: 46.6, duration: 2.4}, // IF I WIN, WE HAVE A PROBLEM sits over black, per the brief
  {kind: 'black', start: 49.0, duration: 1.0}, // THE LYCEUM / COMING SOON sits over black
];

export const TOTAL_DURATION_SECONDS = 50;
