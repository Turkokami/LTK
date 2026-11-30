/**
 * hubs.ts — the route registry.
 *
 * CLAUDE.md §3: single source of truth for navigation, breadcrumbs, segmented sitemaps and the
 * footer. Add a route HERE FIRST, then build it. If it is not in this file it does not exist.
 */

export type HubId =
  | 'fields'
  | 'academy'
  | 'community'
  | 'lab'
  | 'arena'
  | 'trade'
  | 'wire'
  | 'partners'
  | 'about';

export interface Hub {
  id: HubId;
  /** Uppercase eyebrow in the label system. */
  eyebrow: string;
  title: string;
  path: string;
  /** One line, technician-facing. Used on the hub card and in the hub index meta description. */
  blurb: string;
  /** The conversion job this hub does. Keeps the three funnels from blending. */
  job: string;
  /** Primary schema entity for spoke templates in this hub. */
  primaryEntity: string;
  /** Spoke route patterns. `:param` marks a dynamic segment. */
  /**
   * `live: true` marks a static spoke whose page has shipped, so hub indexes can link to it.
   * `index` is the listing page for a templated spoke whose pages have shipped.
   */
  spokes: { pattern: string; label: string; count?: number | 'open'; live?: boolean; index?: string }[];
}

export const HUBS: Hub[] = [
  {
    id: 'fields',
    eyebrow: 'Fields',
    title: 'Every field in pest control',
    path: '/fields/',
    blurb:
      'Pest control is sixteen trades sharing one customer. General pest, termite, wildlife, exclusion, insulation, K9 detection and more: what each job is, who licenses it, and how people get in.',
    job: 'The front door. Educates people about each field and routes them to the people doing it in the Discord.',
    primaryEntity: 'ItemList / Article',
    spokes: [{ pattern: '/fields/:field/', label: 'Field guides', count: 16, index: '/fields/' }],
  },
  {
    id: 'academy',
    eyebrow: 'Academy',
    title: 'Licensing, CEUs and training',
    path: '/academy/',
    blurb:
      'ACE exam prep with practice tests and flashcards, licensing requirements and continuing-education rules for every state, plus group training in the Discord.',
    job: 'Acquisition. This is the front door and the largest traffic driver.',
    primaryEntity: 'Course / Event / FAQPage',
    spokes: [
      { pattern: '/academy/pest-id/', label: 'Pest ID library (field photos)', count: 1, live: true },
      { pattern: '/academy/ace/', label: 'ACE exam prep', count: 1, live: true },
      { pattern: '/academy/ace/practice-test/', label: 'ACE practice test', count: 1, live: true },
      { pattern: '/academy/ace/flashcards/', label: 'ACE flashcards', count: 1, live: true },
      { pattern: '/academy/ace/:module/', label: 'ACE study modules', count: 11, index: '/academy/ace/' },
      { pattern: '/academy/resources/', label: 'Resources the crew recommends', count: 1, live: true },
      { pattern: '/academy/licensing/:state/', label: 'State licensing', count: 50, index: '/academy/licensing/' },
      { pattern: '/academy/ceu/:state/', label: 'State CEU requirements', count: 50, index: '/academy/ceu/' },
      { pattern: '/academy/exam-prep/:category/', label: 'Exam prep by category', count: 5, index: '/academy/exam-prep/' },
      { pattern: '/academy/courses/:slug/', label: 'On-demand courses', count: 30 },
      { pattern: '/academy/sessions/:slug/', label: 'Live sessions', count: 36 },
      { pattern: '/academy/instructors/:slug/', label: 'Instructors', count: 12 },
    ],
  },
  {
    id: 'community',
    eyebrow: 'Community',
    title: 'Discord, events and the podcast',
    path: '/community/',
    blurb:
      'Where the trade hangs out: the Discord, game nights and meetups, the podcast, topic forums and state chapters.',
    job: 'The moat. Self-producing indexable content.',
    primaryEntity: 'DiscussionForumPosting / ProfilePage',
    spokes: [
      { pattern: '/community/podcast/', label: 'The LTK podcast', count: 1, live: true },
      { pattern: '/community/events/', label: 'Events and meetups', count: 1, live: true },
      { pattern: '/community/gallery/', label: 'LTK in pictures', count: 1, live: true },
      { pattern: '/community/forums/:category/', label: 'Forum categories', count: 13, index: '/community/forums/' },
      { pattern: '/community/chapters/:state/', label: 'State chapters', count: 50, index: '/community/chapters/' },
    ],
  },
  {
    id: 'lab',
    eyebrow: 'Lab',
    title: 'Equipment, software and crew picks',
    path: '/lab/',
    blurb:
      'Plain explainers on pest control technology, guides to the field service software operators run, and crew picks of the gear members use. Reviews and field trials are not live yet.',
    job: 'Commercial intent. The hub that makes manufacturers take your call.',
    primaryEntity: 'Product / Review / ItemList',
    spokes: [
      { pattern: '/lab/crew-picks/', label: 'Crew picks: gear members run', count: 1, live: true },
      { pattern: '/lab/technology/:slug/', label: 'Technology explainers', count: 25, index: '/lab/technology/' },
      { pattern: '/lab/reviews/:product/', label: 'Product reviews', count: 60 },
      { pattern: '/lab/software/:slug/', label: 'Software guides', count: 8, live: true, index: '/lab/software/' },
      { pattern: '/lab/compare/:slug/', label: 'Head-to-head comparisons', count: 24 },
      { pattern: '/lab/field-trials/:slug/', label: 'Field trials', count: 8 },
    ],
  },
  {
    id: 'arena',
    eyebrow: 'Arena',
    title: 'Competition and leaderboards',
    path: '/arena/',
    blurb:
      'Skills games built as competency tests: pest ID speed rounds, inspection hunts and lookalike showdowns, with public leaderboards, weekly missions, monthly seasons and community tournaments.',
    job: 'Retention, and the most cleanly sponsorable inventory on the site.',
    primaryEntity: 'Event / ItemList',
    spokes: [
      { pattern: '/arena/daily/', label: 'Daily Drop', count: 1, live: true },
      { pattern: '/arena/agent/', label: 'Your Agent file: ranks and achievements', count: 1, live: true },
      { pattern: '/arena/games/speed-round/', label: 'ACE Speed Round', count: 1, live: true },
      { pattern: '/arena/games/photo-id-sprint/', label: 'Photo ID Sprint', count: 1, live: true },
      { pattern: '/arena/games/inspection-hunt/', label: 'Inspection Hunt', count: 1, live: true },
      { pattern: '/arena/games/lookalike-showdown/', label: 'Lookalike Showdown', count: 1, live: true },
      { pattern: '/arena/field-challenges/', label: 'Field challenges', count: 1, live: true },
      { pattern: '/arena/games/:slug/', label: 'More games', count: 10 },
      { pattern: '/arena/tournaments/:slug/', label: 'Tournaments and leagues', count: 3, live: true, index: '/arena/tournaments/' },
      { pattern: '/arena/leaderboards/', label: 'Leaderboards', count: 1, live: true },
      { pattern: '/arena/season/', label: 'Monthly seasons', count: 1, live: true },
    ],
  },
  {
    id: 'trade',
    eyebrow: 'Trade',
    title: 'Jobs, pay and ownership',
    path: '/trade/',
    blurb:
      'What the work pays by role, who is hiring in your state, and what it takes to start or sell a pest control company.',
    job: 'Career mobility for members; recruiting inventory for operators.',
    primaryEntity: 'JobPosting / Dataset',
    spokes: [
      { pattern: '/trade/pay-and-pricing/', label: 'Pay and pricing talk', count: 1, live: true },
      { pattern: '/trade/jobs/:state/', label: 'Jobs by state', count: 50, index: '/trade/jobs/' },
      { pattern: '/trade/salary/:role/', label: 'Pay data by role', count: 12, index: '/trade/pay-and-pricing/' },
      { pattern: '/trade/start/:state/', label: 'Starting a company', count: 50, index: '/trade/start/' },
      { pattern: '/trade/owners/:slug/', label: 'Running a company', count: 18, index: '/trade/owners/' },
    ],
  },
  {
    id: 'wire',
    eyebrow: 'Wire',
    title: 'Regulatory news and label changes',
    path: '/wire/',
    blurb:
      'Label changes, EPA actions, state regulatory updates, recalls and industry acquisitions. Sourced, dated and fast.',
    job: 'News velocity. The fastest route to habitual return visits.',
    primaryEntity: 'NewsArticle',
    spokes: [
      { pattern: '/wire/:slug/', label: 'Industry news', count: 'open', live: true, index: '/wire/' },
      { pattern: '/wire/regulatory/:state/', label: 'State regulatory', count: 50, index: '/wire/regulatory/' },
    ],
  },
  {
    id: 'partners',
    eyebrow: 'Partners',
    title: 'Sponsorship and partnership',
    path: '/partners/',
    blurb:
      'Who the members are, what can be sponsored, what it costs, and where the line between sponsorship and editorial sits.',
    job: 'Sponsor conversion. Do not open this funnel before the Academy produces traffic.',
    primaryEntity: 'Offer / Organization',
    spokes: [
      { pattern: '/partners/audience/', label: 'Audience data', count: 1, live: true },
      { pattern: '/partners/sponsorship/', label: 'Tiers and pricing', count: 1, live: true },
      { pattern: '/partners/inventory/', label: 'What you can sponsor', count: 1, live: true },
      { pattern: '/partners/:brand/', label: 'Sponsor pages', count: 4, live: true, index: '/partners/' },
      { pattern: '/partners/media-kit/', label: 'Media kit', count: 1, live: true },
    ],
  },
  {
    id: 'about',
    eyebrow: 'Trust',
    title: 'Who runs this and how it works',
    path: '/about/',
    blurb:
      'Who runs LTK, the house rules, how content is researched and dated, how reviews are conducted, and where sponsorship stops.',
    job: 'E-E-A-T anchor. These pages ship before content, not after.',
    primaryEntity: 'AboutPage / Person',
    spokes: [
      { pattern: '/about/team/marcus-scruggs/', label: 'Founder: Marcus Scruggs', count: 1, live: true },
      { pattern: '/about/editorial-standards/', label: 'Editorial standards', count: 1, live: true },
      { pattern: '/about/review-methodology/', label: 'Review methodology', count: 1, live: true },
      { pattern: '/about/sponsorship-policy/', label: 'Sponsorship policy', count: 1, live: true },
      { pattern: '/about/code-of-conduct/', label: 'Code of conduct', count: 1, live: true },
      { pattern: '/about/press/', label: 'Press', count: 1, live: true },
    ],
  },
];

export function getHub(id: HubId): Hub {
  const hub = HUBS.find((h) => h.id === id);
  if (!hub) throw new Error(`Unknown hub: ${id}. Add it to lib/content/hubs.ts first.`);
  return hub;
}

/** Primary nav. Partners and About live in the footer — the three funnels stay separated. */
export const PRIMARY_NAV: HubId[] = ['fields', 'academy', 'community', 'lab', 'arena', 'trade', 'wire'];

/** Forum categories. Ordered by expected thread volume, not alphabetically. */
export const FORUM_CATEGORIES = [
  { slug: 'general-household', name: 'General household' },
  { slug: 'termite-wdo', name: 'Termite & WDO' },
  { slug: 'rodents-exclusion', name: 'Rodents & exclusion' },
  { slug: 'bed-bugs', name: 'Bed bugs' },
  { slug: 'commercial-food-safety', name: 'Commercial & food safety' },
  { slug: 'sales-pricing', name: 'Sales & pricing' },
  { slug: 'owners-operations', name: 'Owners & operations' },
  { slug: 'equipment', name: 'Equipment' },
  { slug: 'wildlife', name: 'Wildlife' },
  { slug: 'mosquito-vector', name: 'Mosquito & vector' },
  { slug: 'fumigation', name: 'Fumigation' },
  { slug: 'turf-ornamental', name: 'Turf & ornamental' },
  { slug: 'rookies', name: 'Rookies' },
] as const;
