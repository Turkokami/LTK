/**
 * events-feed.ts — LTK's competitions: what's running now, its updates, and past events.
 *
 * Member rule (owner questionnaire): no member names unless self-identified. Marcus is the
 * only member named; league results show places and points, not other members' names.
 * Play for fun; prize details stay in the Discord (REGISTRY R-18).
 *
 * `about`, `related` and `sources` are per-event write-ups. The tournament template renders
 * them only when present, so a write-up is never shared across events: each one is written
 * for its own event from the repo's own records (timeline.ts, sponsors.ts, the poster) and from
 * primary sources listed in `sources` and linked on the page.
 */

import { site } from '@/lib/site.config';

export interface EventImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface EventUpdate {
  title: string;
  body: string[];
  image?: EventImage;
}

/** One block of an event's write-up: an H2 and its paragraphs. */
export interface EventSection {
  heading: string;
  body: string[];
}

export interface EventLink {
  label: string;
  href: string;
}

export interface LtkEvent {
  id: string;
  name: string;
  /** Plain-language timing, as LTK announced it. */
  when: string;
  /** ISO start date when known exactly (for Event schema); omitted when only the season is known. */
  startDate?: string;
  /** The game played. */
  game: string;
  /** upcoming = announced, running = under way, past = date has gone by (not a claim about results). */
  status: 'upcoming' | 'running' | 'past';
  /** Last day; after it a running event drops off the 'running now' slots automatically. */
  endDate?: string;
  summary: string;
  sponsors: string[];
  image?: EventImage;
  /** Newest first. */
  updates?: EventUpdate[];
  /** Stream or recording. */
  watch?: string;
  /** Meta description override (140–160 chars) when the generated one doesn't fit. */
  seoDescription?: string;
  /** Event-specific write-up. Rendered only when present; never copy one event's text to another. */
  about?: EventSection[];
  /** Pages on this site that relate to this event. Internal routes only. */
  related?: EventLink[];
  /** Outside primary sources behind facts in `about` (game publisher pages and the like). */
  sources?: EventLink[];
}

export const EVENTS: LtkEvent[] = [
  {
    id: 'pestworld-2026',
    name: 'LTK at PestWorld 2026',
    when: 'October 20 – 23, 2026 · Gaylord Texan, Grapevine, Texas',
    startDate: '2026-10-20',
    endDate: '2026-10-23',
    game: 'In person',
    status: 'upcoming',
    seoDescription: "LTK is heading to PestWorld 2026, October 20 to 23 at the Gaylord Texan in Grapevine, Texas. Meet the crew behind the community; details in the Discord.",
    summary: 'LTK is heading to PestWorld 2026, our first full organizational PestWorld. Explore the community, meet the people behind it, and discover new ways to learn and connect. Meetup details go out in the Discord.',
    sponsors: [],
    image: {
      src: '/events/pestworld-2026-house.webp',
      width: 1100,
      height: 1467,
      alt: 'LTK PestWorld House XXVI: GTA-style art of pest pros, a raccoon, a cockroach and a work truck under palm trees, with Swarm, Pest Patrol, Polaris, Skyhawk Trapmate, Nisus, Pest AI and Rockwell Labs logos',
    },
  },
  {
    id: 'fantasy-football-2026',
    name: 'LTK Fantasy Football',
    when: '2026 season · running now',
    game: 'Fantasy football (NFL)',
    status: 'running',
    summary: 'The LTK league runs all NFL season in the Discord, with weekly results posted here and in the server.',
    sponsors: ['swarm', 'pest-patrol', 'polaris'],
    updates: [
      {
        title: 'Week 1 results (September 2026)',
        body: [
          'Marcus S. opens the season on top with 177.66 points, the best score of the week. Second place posted 161.46 and third 146.62.',
          'Best single player score: Caleb Williams with 37.26 points, on Marcus’s roster.',
        ],
        image: {
          src: '/events/fantasy-football-2026-week-1.webp',
          width: 1672,
          height: 941,
          alt: 'Licensed to Kill Fantasy Football, 2026 season: Week 1 results are in. Sponsored by Swarm Pest Control Marketing, Pest Patrol and Polaris Pest Group.',
        },
      },
    ],
  },
  {
    id: 'ready-or-not-2026',
    endDate: '2026-10-04',
    seoDescription: "LTK's Ready or Not tournament, October 4 at 7 PM: a squad tactics showdown for pest control pros in the LTK Discord. Test your tactics, prove your precision.",
    name: 'LTK Ready or Not tournament',
    when: 'October 4, 2026 · 7 PM',
    startDate: '2026-10-04',
    game: 'Ready or Not',
    status: 'running',
    summary: 'Test your tactics, prove your precision: a squad tactics tournament in the LTK Discord. Sign-ups and details are in the server.',
    sponsors: [],
    image: {
      src: '/events/ready-or-not-2025.webp',
      width: 1000,
      height: 745,
      alt: 'LTK presents: Ready or Not tournament. Test your tactics. Prove your precision.',
    },
  },
  {
    id: 'rocket-league-2026',
    name: 'LTK Rocket League tournament',
    when: 'Sunday, June 28, 2026 · 6:30 PM CT',
    startDate: '2026-06-28',
    game: 'Rocket League',
    status: 'past',
    seoDescription: "LTK's Rocket League tournament, Sunday June 28, 2026 at 6:30 PM CT: rocket-powered soccer for pest pros, sponsored by Swarm, Pest Patrol and Polaris.",
    summary: 'Rocket-powered soccer night in the LTK Discord, sponsored by Swarm Pest Control Marketing, Pest Patrol and Polaris Pest Group.',
    sponsors: ['swarm', 'pest-patrol', 'polaris'],
    image: { src: '/events/rocket-league-2026.webp', width: 1000, height: 1500, alt: 'Rocket League Tournament poster: two rocket cars and the ball, Sunday June 28th, 6:30 PM CT, with Swarm, Pest Patrol, Polaris and LTK logos.' },
  },
  {
    id: 'cod-zombies-solo-survival',
    name: 'LTK Cold War Zombies Solo Survival',
    when: 'Solo challenge',
    game: 'Call of Duty: Black Ops Cold War — Zombies',
    status: 'past',
    seoDescription: "LTK's Call of Duty Cold War Zombies Solo Survival: one player, no backup, highest round wins. Sponsored by Swarm, Pest Patrol and Polaris Pest Group.",
    summary: 'One player, no backup, survive the horde: the highest round reached wins. Sponsored by Swarm, Pest Patrol and Polaris Pest Group.',
    sponsors: ['swarm', 'pest-patrol', 'polaris'],
    image: { src: '/events/cod-zombies-solo.webp', width: 1000, height: 1500, alt: 'Call of Duty Cold War Zombies Solo Survival poster: a soldier on a ledge above a zombie horde. Mode: solo zombies survival; winner: highest round reached.' },
  },
  {
    id: 'apex-legends-2026',
    name: 'LTK Apex Legends tournament',
    when: 'Weekend of February 21, 2026',
    startDate: '2026-02-21',
    game: 'Apex Legends',
    status: 'past',
    summary: 'A weekend Apex Legends tournament for LTK Discord members.',
    sponsors: ['steri-fab', 'pest-patrol', 'polaris', 'swarm'],
    image: {
      src: '/events/apex-legends-2026.webp',
      width: 1024,
      height: 1536,
      alt: 'LTK Apex Legends tournament poster, weekend of February 21st, with Steri-Fab, Pest Patrol, Polaris Pest Group and Swarm Pest Control Marketing logos.',
    },
  },
  {
    id: 'poker-2026',
    name: 'LTK Poker Tournament',
    when: 'January 24, 2026 · 7 PM CST',
    startDate: '2026-01-24',
    game: 'Poker',
    status: 'past',
    seoDescription: "LTK's poker tournament night, January 24, 2026 at 7 PM CST, in the LTK Discord, sponsored by Steri-Fab, Swarm, Pest Patrol and Polaris Pest Group.",
    summary: 'A poker night in the LTK Discord, sponsored by Steri-Fab, Swarm, Pest Patrol and Polaris Pest Group.',
    sponsors: ['steri-fab', 'swarm', 'pest-patrol', 'polaris'],
  },
  {
    id: 'battlefield-6-2025',
    name: 'LTK Battlefield 6 Competition',
    when: 'December 12 – 14, 2025',
    startDate: '2025-12-12',
    game: 'Battlefield 6',
    status: 'past',
    seoDescription: "LTK's Battlefield 6 Competition, December 12 to 14, 2025: a weekend battle with four winners, sponsored by Steri-Fab, Swarm, Pest Patrol and Polaris.",
    summary: 'A weekend Battlefield 6 competition hosted by LTK with four winners, backed by Steri-Fab, Swarm, Pest Patrol and Polaris Pest Group.',
    sponsors: ['steri-fab', 'swarm', 'pest-patrol', 'polaris'],
    image: { src: '/events/battlefield-6-2025.webp', width: 1000, height: 1018, alt: 'Battlefield 6 Competition poster, hosted by LTK: four soldiers in a burning city street.' },
    about: [
      {
        heading: 'A weekend on a new release',
        body: [
          'Battlefield 6 was barely two months old when this competition ran. Electronic Arts launched it on October 10, 2025, on PlayStation 5, Xbox Series X|S and PC through Steam, the EA app and the Epic Games Store, and the first day of the competition fell exactly nine weeks later. EA’s launch post names Conquest, Breakthrough and Rush among the returning multiplayer modes, plus a new one called Escalation.',
          `It also capped a busy autumn for the crew. In October, members from across the country had met face to face at the ${site.shortName} house during PestWorld 2025, and this was the last dated tournament of the year in the ${site.shortName} record.`,
        ],
      },
      {
        heading: 'Four sponsors behind one event',
        body: [
          `It was the first event in the ${site.shortName} tournament record backed by Steri-Fab, Swarm, Pest Patrol and Polaris Pest Group together. Three of them had backed earlier events. Polaris came on as a sponsor on December 2, 2025, ten days before the competition started, and a month before that the Discord had opened its #our-sponsors channel to introduce Pest Patrol PDX and Swarm Pest Control Marketing to members.`,
          'Steri-Fab makes an insecticide and disinfectant in one spray. Swarm is a Tucson, Arizona agency that does digital marketing only for pest control companies. Pest Patrol PDX is a locally owned pest control company working homes and businesses around Portland and Salem, Oregon. Polaris Pest Group brings established pest control companies across the Southwest under one roof.',
          'The same four came back for the poker night on January 24, 2026, and the Apex Legends weekend that February.',
        ],
      },
      {
        heading: 'Who won',
        body: [
          'The four winners aren’t named on this page. A member’s name appears on this site only when that member has put it forward themselves, so if you want the story of how the weekend went, ask in the Discord.',
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Poker Tournament, January 2026`, href: '/arena/tournaments/poker-2026/' },
      { label: `${site.shortName} Apex Legends tournament, February 2026`, href: '/arena/tournaments/apex-legends-2026/' },
      { label: `Every ${site.shortName} event and sponsor milestone, in order`, href: '/community/events/' },
      { label: 'What sponsors can and can’t buy', href: '/about/sponsorship-policy/' },
    ],
    sources: [{ label: 'EA: Battlefield 6 launches today (October 10, 2025)', href: 'https://www.ea.com/news/battlefield-6-launches-today' }],
  },
  {
    id: 'osrs-ironman-2025',
    seoDescription: "LTK's Old School RuneScape Ironman Challenge ran July 18 to August 18, 2025, backed by Steri-Fab, Swarm and Pest Patrol. A month-long grind for pest pros.",
    name: 'LTK Old School RuneScape Ironman Challenge',
    when: 'July 18 – August 18, 2025',
    startDate: '2025-07-18',
    game: 'Old School RuneScape',
    status: 'past',
    summary: 'A month-long Ironman challenge in Old School RuneScape, backed by Steri-Fab, Swarm and Pest Patrol.',
    sponsors: ['steri-fab', 'swarm', 'pest-patrol'],
    image: { src: '/events/osrs-ironman-2025.webp', width: 1000, height: 1000, alt: 'Old School RuneScape Ironman Challenge, July 18 to August 18, with Steri-Fab, Swarm and Pest Patrol logos.' },
  },
  {
    id: 'college-football-2025',
    name: 'LTK College Football 2025',
    when: 'July 9, 2025',
    startDate: '2025-07-09',
    game: 'College Football 25',
    status: 'past',
    summary: 'A College Football 25 game night, 6 to 9 PM, sponsored by Swarm Pest Control Marketing.',
    sponsors: ['swarm'],
    image: { src: '/events/college-football-2025.webp', width: 1000, height: 1000, alt: 'College Football 2025 poster: a player standing over a pack of rats, July 9th, 6 to 9 PM, sponsored by Swarm Pest Control Marketing.' },
  },
  {
    id: 'halo-3-2025',
    name: 'LTK Halo 3 tournament',
    when: 'June 21, 2025',
    startDate: '2025-06-21',
    game: 'Halo 3',
    status: 'past',
    summary: 'A Halo 3 tournament night, 6 to 10 PM, hosted by Pest Patrol and streamed live on the LTK YouTube channel.',
    image: { src: '/events/halo-3-2025.webp', width: 1000, height: 1500, alt: 'Halo event poster: June 21, 6 to 10, hosted by Pest Patrol, with the LTK badge and Master Chief.' },
    sponsors: ['pest-patrol', 'steri-fab'],
    watch: 'https://www.youtube.com/watch?v=ouDDiWHdpco',
  },
  {
    id: 'snowrunner-2025',
    seoDescription: "LTK's Snowrunner tournament, June 7, 2025: an off-road hauling night for pest control pros in the LTK Discord. See the poster and every other LTK event.",
    name: 'LTK Snowrunner tournament',
    when: 'June 7, 2025',
    startDate: '2025-06-07',
    game: 'Snowrunner',
    status: 'past',
    summary: 'An off-road hauling tournament in Snowrunner, 8 PM in the Discord.',
    sponsors: [],
    image: { src: '/events/snowrunner-2025.webp', width: 1000, height: 1500, alt: 'LTK Tournament: Snowrunner, June 7th at 8 PM, a truck pushing through deep snow.' },
  },
  {
    id: 'warhammer-kill-team-2025',
    seoDescription: "LTK's in-person Warhammer Kill Team tournament and painting contest, June 1, 2025, at Dragon's Lair Comics & Fantasy in Houston, backed by Nisus.",
    name: 'LTK Warhammer Kill Team & painting contest',
    when: 'June 1, 2025',
    startDate: '2025-06-01',
    game: 'Warhammer 40,000: Kill Team',
    status: 'past',
    summary: 'LTK’s in-person tabletop day at Dragon’s Lair Comics & Fantasy in Houston: a Kill Team tournament plus a miniature painting contest, backed by Nisus.',
    sponsors: ['nisus'],
    image: { src: '/events/warhammer-kill-team-2025.webp', width: 1000, height: 1294, alt: 'Painting contest and Warhammer 40,000 Kill Team tournament poster, Dragon’s Lair Comics & Fantasy, Houston, June 1st, 10 AM, with LTK and Nisus logos.' },
  },
  {
    id: 'kill-race-2025',
    seoDescription: "LTK's Helldivers 2 Kill Race, May 24 to 25, 2025: eliminate the Terminid menace. A weekend kill race for pest control pros, backed by Nisus.",
    name: 'LTK Helldivers 2 Kill Race',
    when: 'May 24 – 25, 2025',
    startDate: '2025-05-24',
    game: 'Helldivers 2',
    status: 'past',
    summary: 'Eliminate the Terminid menace: a weekend kill race in Helldivers 2, backed by Nisus.',
    sponsors: ['nisus'],
    image: { src: '/events/kill-race-2025.webp', width: 1000, height: 1500, alt: 'Kill Race tournament poster, May 24th to 25th: eliminate the Terminid menace, with Nisus and LTK logos.' },
  },
  {
    id: 'fall-guys-siteone-2025',
    name: 'LTK Fall Guys Tournament',
    when: 'March 28, 2025 · 6 PM CST',
    startDate: '2025-03-28',
    game: 'Fall Guys',
    status: 'past',
    seoDescription: "LTK's Licensed to Kill Fall Guys Tournament, March 28, 2025 at 6 PM CST, presented by SiteOne Landscape Supply. Win big, or die trying, pest pros.",
    summary: 'SiteOne Landscape Supply presents the Licensed to Kill Fall Guys Tournament. Win big… or die trying.',
    sponsors: ['siteone'],
    image: { src: '/events/fall-guys-siteone.webp', width: 1000, height: 1500, alt: 'SiteOne Landscape Supply presents the Licensed to Kill Fall Guys Tournament, March 28th at 6 PM CST: spy-themed Fall Guys characters in an explosion.' },
    about: [
      {
        heading: 'The first tournament with a sponsor on the poster',
        body: [
          `On March 28, 2025, at 6 PM Central, ${site.shortName} ran its first sponsored tournament. SiteOne Landscape Supply presented it, and the poster ran the Licensed to Kill name over a spy theme with the line “Win big… or die trying.”`,
          'The Discord server behind it was a little over three months old. It opened on December 14, 2024, as a place where techs on different routes could game together and get to know each other. The YouTube channel posted its first video on February 20, 2025, and the podcast’s industry interview series started on March 11, seventeen days before this tournament.',
          'This page has no finishing order. The site only names members who have put their own name forward.',
        ],
      },
      {
        heading: 'The game',
        body: [
          'Fall Guys is developed by Mediatonic and published by Epic Games, whose store page calls it a free, cross-platform massively multiplayer party royale game. Players stumble through rounds of obstacles until the last one standing takes the crown. Free to download, with cross-play between platforms, it is about as easy as games get for pulling a mixed PC and console crowd into one lobby.',
        ],
      },
      {
        heading: 'Who presented it',
        body: [
          'SiteOne Landscape Supply is a landscape and pest control supply distributor. Presenting the tournament put its name at the top of the poster. Title rights to a league or tournament are one of the things a sponsor can buy in the Arena under the published sponsorship policy. A review or a comparison in the Lab is not.',
        ],
      },
      {
        heading: 'What came next',
        body: [
          'About two months later Nisus backed two events back to back: the Helldivers 2 Kill Race on May 24 and 25, 2025, and a Warhammer 40,000 Kill Team day at Dragon’s Lair Comics & Fantasy in Houston on June 1, the first tournament the crew held face to face.',
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Helldivers 2 Kill Race, May 2025`, href: '/arena/tournaments/kill-race-2025/' },
      { label: `${site.shortName} Warhammer Kill Team & painting contest, June 2025`, href: '/arena/tournaments/warhammer-kill-team-2025/' },
      { label: 'SiteOne Landscape Supply on this site', href: '/partners/siteone/' },
      { label: `Every ${site.shortName} event and sponsor milestone, in order`, href: '/community/events/' },
    ],
    sources: [
      { label: 'Epic Games Store: Fall Guys', href: 'https://store.epicgames.com/p/fall-guys' },
      { label: 'Epic Games: Fall Guys goes free for all', href: 'https://www.epicgames.com/site/en-US/news/fall-guys-goes-free-for-all-on-playstation-xbox-nintendo-switch-and-the-epic-games-store' },
    ],
  },
];

const today = () => new Date().toISOString().slice(0, 10);
/** Upcoming first, then running; anything whose endDate has passed drops out. */
export const RUNNING = EVENTS.filter((e) => (e.status === 'running' || e.status === 'upcoming') && (!e.endDate || e.endDate >= today()));
export const PAST = EVENTS.filter((e) => e.status === 'past' || (e.status !== 'upcoming' && !!e.endDate && e.endDate < today()));

/** The label to show for an event right now. */
export function statusLabel(e: LtkEvent): 'Coming up' | 'Running now' | 'Past' {
  if (e.endDate && e.endDate < today()) return 'Past';
  if (e.status === 'upcoming') return 'Coming up';
  return e.status === 'running' ? 'Running now' : 'Past';
}
