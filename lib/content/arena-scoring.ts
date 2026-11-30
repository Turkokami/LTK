/**
 * arena-scoring.ts — how each Arena game scores, in plain words, for the pages that explain
 * the boards (/arena/leaderboards/).
 *
 * These lines restate the rules coded in the game components. They are copied, not imported,
 * because the round lengths live as private constants inside each client component. If a game's
 * timer or points change, change the line here in the same commit:
 *
 *   speed-round      components/arena/SpeedRound.tsx       ROUND_SECONDS, 100 + 10 × streak
 *   photo-id-sprint  components/arena/PhotoSprint.tsx      ROUND_SECONDS, 100 + 10 × streak
 *   inspection-hunt  components/arena/InspectionHunt.tsx   SECONDS, PROBLEMS_PER_ROUND, PENALTY
 *   lookalike        components/arena/LookalikeShowdown.tsx ROUNDS, SECONDS, 100 + 10 × left + 20 × streak
 *
 * `game` is the board key used by app/api/leaderboard/route.ts.
 */

export interface ArenaGameRules {
  /** Board key in /api/leaderboard. */
  game: 'speed-round' | 'photo-id-sprint' | 'inspection-hunt' | 'lookalike';
  name: string;
  href: string;
  /** What one round is. */
  round: string;
  /** How points are earned. */
  points: string;
}

export const ARENA_GAME_RULES: ArenaGameRules[] = [
  {
    game: 'speed-round',
    name: 'ACE Speed Round',
    href: '/arena/games/speed-round/',
    round: '60 seconds, as many ACE-style questions as you can answer',
    points: '100 a right answer, plus 10 for every answer already in your streak. A miss resets the streak.',
  },
  {
    game: 'photo-id-sprint',
    name: 'Photo ID Sprint',
    href: '/arena/games/photo-id-sprint/',
    round: '60 seconds of member field photos: name the pest group',
    points: '100 a right answer, plus 10 for every answer already in your streak. A miss resets the streak.',
  },
  {
    game: 'inspection-hunt',
    name: 'Inspection Hunt',
    href: '/arena/games/inspection-hunt/',
    round: '75 seconds to find six problems on a house exterior',
    points: '100 a problem. Find all six and you get 200 more, plus 10 for each second left. Tapping something that is fine costs 5 seconds.',
  },
  {
    game: 'lookalike',
    name: 'Lookalike Showdown',
    href: '/arena/games/lookalike-showdown/',
    round: '12 clues, 10 seconds each, two lookalike pests to pick from',
    points: '100 a right answer, plus 10 for each second left and 20 for every answer already in your streak.',
  },
];

/**
 * Streak scoring used by the ACE Speed Round and the Photo ID Sprint: each right answer pays
 * 100 plus 10 for every answer already in the streak (components/arena/SpeedRound.tsx and
 * PhotoSprint.tsx, `100 + 10 * streak`). A miss resets the streak. Kept as named values so the
 * game pages can work examples out from the rule instead of typing numbers by hand.
 */
export const STREAK_SCORING = { base: 100, perStreak: 10 } as const;

/** Points for `n` right answers in a row from a standing start. */
export function streakRunScore(n: number): number {
  return STREAK_SCORING.base * n + (STREAK_SCORING.perStreak * n * (n - 1)) / 2;
}

/** Fewest right answers in a row that reach `target` points. */
export function hitsInARowFor(target: number): number {
  let n = 0;
  while (streakRunScore(n) < target) n += 1;
  return n;
}

/**
 * How long the answer stays on screen before the next question, in milliseconds, by result.
 * The clock keeps running through the pause, so a miss costs more time than a hit. Copied from
 * the components (SpeedRound FEEDBACK_MS / 2 and FEEDBACK_MS; PhotoSprint 700 and 1400).
 */
export const FEEDBACK_PAUSE_MS = {
  'speed-round': { hit: 425, miss: 850 },
  'photo-id-sprint': { hit: 700, miss: 1400 },
} as const;
