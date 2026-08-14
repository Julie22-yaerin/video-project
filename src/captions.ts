// Typography cues. Kept deliberately sparse -- rule 8 in MASTER_PROMPT.md is
// "do not use excessive text." Only the moments the brief explicitly calls
// out as typography beats get a card; everything else relies on the
// voiceover + footage alone.

export type Caption = {
  start: number;
  duration: number;
  lines: string[];
  size?: 'normal' | 'large';
};

export const captions: Caption[] = [
  {start: 0.0, duration: 1.2, lines: ['I FUCKING HATE SCHOOL.']},
  {start: 1.2, duration: 1.8, lines: ["SO I'M GOING TO BEAT IT."]},
  {
    start: 22.0,
    duration: 2.0,
    lines: ['DUMB-SCROLL MY WAY', 'THROUGH SCHOOL.'],
    size: 'large',
  },
  {
    start: 46.6,
    duration: 2.4,
    lines: ['IF I WIN,', 'WE HAVE A PROBLEM.'],
    size: 'large',
  },
  {start: 49.0, duration: 0.6, lines: ['THE LYCEUM']},
  {start: 49.6, duration: 0.4, lines: ['COMING SOON']},
];
