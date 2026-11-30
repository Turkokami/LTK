/**
 * ACE exam facts for the flashcards and practice test pages (app/academy/ace/flashcards/ and
 * app/academy/ace/practice-test/). Numbers only: each page words them its own way.
 *
 * Every value below was read on ESA Certification's own pages on ACE_FACTS_OPENED. If ESA
 * changes a number, change it here and both pages follow. The content outline page is marked
 * "Last Updated: July 30, 2015" by ESA; treat its pest order as emphasis, not a promise.
 */

export const ACE_FACTS_OPENED = '2026-11-30';

export const ESA_URLS = {
  program: 'https://entocert.org/ace',
  exam: 'https://entocert.org/ace/exam',
  outline: 'https://entocert.org/certification/ace/exam/outline',
  eligibility: 'https://entocert.org/ace/eligibility',
  renew: 'https://entocert.org/ace/renew',
  resources: 'https://entocert.org/ace/resources',
} as const;

/** From https://entocert.org/ace/exam */
export const ACE_EXAM = {
  questions: 150,
  minutes: 180,
  passPercent: 75,
  retakeMinDays: 30,
  retakeMaxDays: 365,
  /** Attempts covered by the application fee. */
  includedAttempts: 2,
  retakeFee: 75,
  retakeFeeMember: 50,
  /** Month ESA moved all exams to remote proctoring through ProctorU. */
  remoteProctoringFrom: 'July 2026',
  domains: [
    { name: 'Inspection and identification', weight: 45 },
    { name: 'Monitoring', weight: 12 },
    { name: 'Selection and implementation of control methods', weight: 28 },
    { name: 'Evaluation', weight: 15 },
  ],
} as const;

/** Seconds per question at ESA's pace: the whole time limit spread over every question. */
export const ACE_SECONDS_PER_QUESTION = Math.round((ACE_EXAM.minutes * 60) / ACE_EXAM.questions);

/** From https://entocert.org/ace, /ace/eligibility, /ace/renew and /ace/resources */
export const ACE_REQUIREMENTS = {
  experienceYears: 5,
  /** Years of experience required after a degree in entomology or a related life science. */
  degreeExperienceYears: { bachelors: 3, masters: 2, phd: 1 },
  referenceLetters: 2,
  minStudyHours: 40,
  renewalYears: 3,
  renewalCeus: 18,
} as const;
