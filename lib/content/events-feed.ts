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
  /** In-person venue. Without one, Event markup treats the event as online (it ran in the Discord). */
  venue?: { name: string; locality: string; region: string };
  /** Set when the event belongs to someone else (PestWorld is NPMA's). Those pages carry no Event markup,
   *  because LTK didn't organise them. */
  externalHost?: string;
}

export const EVENTS: LtkEvent[] = [
  {
    id: 'pestworld-2026',
    name: 'LTK at PestWorld 2026',
    when: 'October 20 – 23, 2026 · Gaylord Texan, Grapevine, Texas',
    startDate: '2026-10-20',
    endDate: '2026-10-23',
    game: 'In person',
    status: 'past',
    externalHost: 'National Pest Management Association',
    seoDescription: "PestWorld 2026 in Grapevine, Texas, October 20 to 23: NPMA's schedule, CEU sessions and hall hours, and LTK's plan for its first full organizational PestWorld.",
    summary: 'NPMA set PestWorld 2026 for October 20 to 23 at the Gaylord Texan in Grapevine, Texas. LTK billed it as its first full organizational PestWorld, with a house planned for the week, and said meetup details would go out in the Discord.',
    sponsors: [],
    image: {
      src: '/events/pestworld-2026-house.webp',
      width: 1100,
      height: 1467,
      alt: 'LTK PestWorld House XXVI: GTA-style art of pest pros, a raccoon, a cockroach and a work truck under palm trees, with Swarm, Pest Patrol, Polaris, Skyhawk Trapmate, Nisus, Pest AI and Rockwell Labs logos',
    },
    about: [
      {
        heading: 'NPMA’s week in Grapevine',
        body: [
          'PestWorld is the National Pest Management Association’s convention. The 2026 edition was set for October 20 to 23 at the Gaylord Texan Resort and Convention Center in Grapevine, Texas, under the tagline “Built for This Business.”',
          'NPMA’s published schedule opened with the Opening Ceremony on Tuesday, October 20, hosted by emcee and mentalist Sean Bott. Riaz Meghji had the main stage on Wednesday with “Every Conversation Counts: Building Extraordinary Relationships in a Changed World.” Kyle Scheele followed on Thursday with “Becoming an Idea Factory,” the same day as the Industry Awards, and the closing party, PestFest, was set for Friday, October 23.',
        ],
      },
      {
        heading: 'Sessions, CEUs and the hall',
        body: [
          'NPMA’s registration announcement of May 11, 2026, promised more than 40 education sessions across business, fumigation, safety, technical, wildlife and wood-destroying organism topics, with CEU opportunities along the way. NPMA’s event pages don’t say how each state credits those sessions. Before you count a session toward a renewal, confirm with your own licensing agency that it qualifies, and keep your proof of attendance.',
          'NPMA listed the exhibit hall hours as 2 to 6 PM on Tuesday, 10 AM to 2 PM on Wednesday and Thursday, and 8 to 10 AM on Friday. That Friday window is two hours, half of any other day’s.',
        ],
      },
      {
        heading: `Where ${site.shortName} fits`,
        body: [
          `${site.shortName} billed 2026 as its first full organizational PestWorld. The year before, members from across the country met face to face at the ${site.shortName} house during PestWorld 2025, and the photos from that week are in the gallery.`,
          `For Grapevine the plan was a house again, and the PestWorld House shirt on this page was made for it. The shirt’s GTA-style back art is the poster at the top of the page, and it carries seven company logos: Swarm, Pest Patrol, Polaris, Skyhawk Trapmate, Nisus, Pest AI and Rockwell Labs. The same poster also turns up on the ${site.shortName} table at a college and career fair in the gallery.`,
          `This page doesn’t report how the week went. ${site.shortName} said meetup details would go out in the ${site.discord.name}, and that is still the place to ask about the house.`,
        ],
      },
    ],
    related: [
      { label: 'PestWorld 2026 heads to Grapevine, Texas: the Wire’s preview', href: '/wire/pestworld-2026-grapevine-texas/' },
      { label: `The ${site.shortName} house at PestWorld 2025, in pictures`, href: '/community/gallery/#pestworld-2025' },
      { label: 'CEU requirements, state by state', href: '/academy/ceu/' },
      { label: `${site.shortName} in Texas`, href: '/community/chapters/texas/' },
    ],
    sources: [
      { label: 'NPMA: PestWorld 2026', href: 'https://www.npmapestworld.org/pestworld2026/' },
      { label: 'NPMA: registration opens for PestWorld 2026 (May 11, 2026)', href: 'https://www.npmapestworld.org/your-business/latest-news/built-for-this-business-registration-opens-for-pestworld-2026/' },
      { label: 'NPMA: PestWorld 2026 main stage lineup (June 1, 2026)', href: 'https://www.npmapestworld.org/your-business/latest-news/pestworld-2026-announces-dynamic-main-stage-lineup/' },
      { label: 'NPMA: PestWorld 2026 exhibit hall', href: 'https://npmapestworld.org/attend/industry-events-calendar/pestworld-2026/exhibit-hall/' },
    ],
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
    about: [
      {
        heading: 'A league that runs all season',
        body: [
          `Most ${site.shortName} events last a night or a weekend. The fantasy football league runs the whole 2026 NFL season in the ${site.discord.name}, and it is the one event in this archive that posts results here as the season goes, starting with the Week 1 update above.`,
          'Swarm Pest Control Marketing, Pest Patrol PDX and Polaris Pest Group sponsor the season. Their names sit on a “Sponsored by” line on every weekly results graphic, their logos are on this page, and they get a mention whenever results post in the Discord. That is the season sponsorship exactly as the sponsor inventory lists it, and this league is the working example.',
          'The same three companies backed the Rocket League night in June 2026 and the Cold War Zombies Solo Survival challenge.',
        ],
      },
      {
        heading: 'The NFL calendar behind it',
        body: [
          'The league plays to the NFL’s 2026 schedule. The NFL’s list of important dates puts Kickoff Weekend on September 9 and 10 and September 13 and 14, 2026, and Week 18 on January 9 and 10, 2027. Wild Card Weekend follows on January 16 to 18, and Super Bowl LXI is set for February 14, 2027, at SoFi Stadium in Inglewood, California.',
          'The league’s own playoff weeks aren’t listed on this page. Ask in the Discord.',
        ],
      },
      {
        heading: 'Why only one member is named',
        body: [
          'A member is named here only after putting their own name forward. That is why the Week 1 update names the top scorer and gives second and third place by points alone.',
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Rocket League tournament, June 2026`, href: '/arena/tournaments/rocket-league-2026/' },
      { label: `${site.shortName} Cold War Zombies Solo Survival`, href: '/arena/tournaments/cod-zombies-solo-survival/' },
      { label: 'What a season sponsorship includes', href: '/partners/inventory/' },
      { label: 'Running now, with the latest results', href: '/community/events/' },
    ],
    sources: [{ label: 'NFL: 2026-27 important dates', href: 'https://www.nfl.com/news/2026-27-national-football-league-important-dates' }],
  },
  {
    id: 'ready-or-not-2026',
    endDate: '2026-10-04',
    seoDescription: "LTK's Ready or Not tournament, October 4 at 7 PM: a squad tactics showdown for pest control pros in the LTK Discord. Test your tactics, prove your precision.",
    name: 'LTK Ready or Not tournament',
    when: 'October 4, 2026 · 7 PM',
    startDate: '2026-10-04',
    game: 'Ready or Not',
    status: 'past',
    summary: 'Test your tactics, prove your precision: a squad tactics tournament in the LTK Discord. Sign-ups and details are in the server.',
    sponsors: [],
    image: {
      src: '/events/ready-or-not-2025.webp',
      width: 1000,
      height: 745,
      alt: 'LTK presents: Ready or Not tournament. Test your tactics. Prove your precision.',
    },
    about: [
      {
        heading: 'Early October on the calendar',
        body: [
          `The Ready or Not tournament was set for 7 PM on October 4, 2026, in the ${site.discord.name}, under the poster line “Test your tactics. Prove your precision.” It is the latest dated tournament in this archive. The fantasy football season was already under way, and PestWorld 2026 in Grapevine, Texas, was a little over two weeks out. No sponsor is credited for this one.`,
        ],
      },
      {
        heading: 'What VOID Interactive built',
        body: [
          'Ready or Not comes from VOID Interactive, which calls it “an intense, tactical, first-person shooter” set in “a modern-day world in which SWAT police units are called to defuse hostile and confronting situations.” VOID says it consulted police teams around the world to build rules of engagement and a scoring system meant to be both challenging and realistic.',
          'Planning happens on a tactical tablet on your character’s chest, where you listen to briefings, check intel and objectives, and draw on floor plans before you move. The PlayStation listing sets the missions in the fictional city of Los Sueños, where you choose and equip your squad, and squadmate and hostage deaths “take a profound psychological toll on surviving team members.”',
          'On PC it sells through Steam and the Epic Games Store. Its PlayStation listing names VOID Interactive as publisher and gives a PS5 release date of July 15, 2025. With crossplay, it supports up to five players in co-op on all platforms.',
        ],
      },
      {
        heading: 'A different kind of shooter night',
        body: [
          `The tournament archive already had plenty of shooters: the Helldivers 2 Kill Race, Halo 3, the Battlefield 6 Competition and Apex Legends among them. Ready or Not is the first in the record built around police tactics, and its PlayStation listing’s pitch is to follow the rules of engagement, communicate with your team and execute flawlessly. That suits the poster’s promise to test tactics and prove precision.`,
        ],
      },
    ],
    related: [
      { label: `${site.shortName} at PestWorld 2026`, href: '/arena/tournaments/pestworld-2026/' },
      { label: `${site.shortName} Fantasy Football 2026`, href: '/arena/tournaments/fantasy-football-2026/' },
      { label: `${site.shortName} Battlefield 6 Competition, December 2025`, href: '/arena/tournaments/battlefield-6-2025/' },
      { label: 'What’s on in the Discord this month', href: '/community/events/' },
    ],
    sources: [
      { label: 'VOID Interactive: Ready or Not', href: 'https://voidinteractive.net/ready-or-not/' },
      { label: 'PlayStation: Ready or Not', href: 'https://www.playstation.com/en-us/games/ready-or-not/' },
    ],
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
    about: [
      {
        heading: 'Sunday night, three sponsors',
        body: [
          `The Rocket League tournament was set for Sunday, June 28, 2026, at 6:30 PM Central, in the ${site.discord.name}. Swarm Pest Control Marketing, Pest Patrol PDX and Polaris Pest Group sponsored it, and their logos share the poster with two rocket cars and the ball.`,
          'It is the first dated event in the record after the Apex Legends weekend that February. The three sponsors are the same three behind the Cold War Zombies Solo Survival challenge and the 2026 fantasy football league.',
        ],
      },
      {
        heading: 'The week around it',
        body: [
          `The next day, June 29, Professional Pest Controller, the British Pest Control Association’s magazine, ran “Licensed to connect,” an interview with Marcus about how ${site.shortName} works, in issue 123. Eight days after that, on July 7, Season 2 of the podcast opened live with a debate over how much access homeowners should have to professional pest control products.`,
        ],
      },
      {
        heading: 'Soccer with rocket cars',
        body: [
          'Psyonix develops and publishes Rocket League. Its Epic Games Store page calls the game “a high-powered hybrid of arcade-style soccer and vehicular mayhem” and offers it free to play, with online 1v1, 2v2 and 3v3 modes.',
          `Inventory, competitive rank and Rocket Pass tier carry across any connected platform, so a player’s rank comes along whichever platform they bring. Beyond the standard modes there are extras such as Rumble, Snow Day and Hoops, and the game runs its own free in-game tournaments all season, matched by rank. The ${site.shortName} tournament was a separate night, among members in the Discord.`,
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Apex Legends tournament, February 2026`, href: '/arena/tournaments/apex-legends-2026/' },
      { label: `${site.shortName} Cold War Zombies Solo Survival`, href: '/arena/tournaments/cod-zombies-solo-survival/' },
      { label: `Press coverage of ${site.shortName}`, href: '/about/press/' },
      { label: 'Listen to the podcast', href: '/community/podcast/' },
    ],
    sources: [{ label: 'Epic Games Store: Rocket League', href: 'https://store.epicgames.com/p/rocket-league' }],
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
    about: [
      {
        heading: 'One player, one run',
        body: [
          'The rules fit on the poster: solo Zombies survival in Call of Duty: Black Ops Cold War, and the highest round reached wins. The art matches, with a lone soldier on a ledge above the horde.',
          'Cold War’s round-based Zombies was built for a squad. Activision’s Free Access Week post from January 2021 describes the Die Maschine map, set in an abandoned World War II era lab in Poland, as a round-based experience where up to four players can drop in and try to survive. This challenge takes the other three away, so every round reached is one player’s doing.',
        ],
      },
      {
        heading: 'What a solo run has to work with',
        body: [
          'Activision’s Zombies page says every weapon carries a rarity, and the higher the rarity, the greater the damage. Classic perks like Juggernog and Speed Cola return. The Free Access Week post adds the Pack-a-Punch Machine, which gives any weapon a serious boost. Treyarch kept adding round-based maps after launch, Mauer der Toten among them in the Season Four mid-season update.',
          'Black Ops Cold War itself came out on November 13, 2020, the date of Activision’s launch-day post, and its Zombies mode was the first in the franchise playable across platforms through cross-play.',
        ],
      },
      {
        heading: 'Undated, but not unbacked',
        body: [
          `The archive doesn’t give this challenge a date. Its backers are Swarm Pest Control Marketing, Pest Patrol PDX and Polaris Pest Group, the same three behind the Rocket League night in June 2026 and the 2026 fantasy football league. Polaris came on as an ${site.shortName} sponsor on December 2, 2025.`,
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Rocket League tournament, June 2026`, href: '/arena/tournaments/rocket-league-2026/' },
      { label: `${site.shortName} Fantasy Football 2026`, href: '/arena/tournaments/fantasy-football-2026/' },
      { label: 'Polaris Pest Group on this site', href: '/partners/polaris/' },
      { label: 'Pest Patrol PDX on this site', href: '/partners/pest-patrol/' },
    ],
    sources: [
      { label: 'Call of Duty: Black Ops Cold War Zombies', href: 'https://www.callofduty.com/content/atvi/callofduty/blackopscoldwar/web/en/zombies.html' },
      { label: 'Call of Duty: Black Ops Cold War Zombies Free Access Week (January 2021)', href: 'https://www.callofduty.com/blog/2021/01/Black-Ops-Cold-War-Zombies-Free-Access-Week' },
      { label: 'Call of Duty: welcome to Black Ops Cold War (November 13, 2020)', href: 'https://www.callofduty.com/blog/2020/11/Announcement-Welcome-to-Call-of-Duty-Black-Ops-Cold-War' },
    ],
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
    about: [
      {
        heading: 'Same four sponsors, third time running',
        body: [
          `The Apex Legends tournament took the weekend of February 21, 2026, backed by Steri-Fab, Pest Patrol PDX, Polaris Pest Group and Swarm Pest Control Marketing. That made it the third ${site.shortName} event running with the same four names on it, after the Battlefield 6 Competition in December 2025 and the poker night on January 24.`,
          'The run of four ended here. The next dated event in the record, the Rocket League night on June 28, 2026, had three of them: Swarm, Pest Patrol and Polaris. For Steri-Fab it was the fifth event in the record, counting from the Halo 3 night in June 2025.',
        ],
      },
      {
        heading: 'The example on the sponsor sheet',
        body: [
          'When this site lists what a tournament sponsor gets, this is the event it points to as the example: the logo on the poster, shout-outs during the live stream, the sponsor’s name in the stream title and description, and a page in this archive. This page is that last item, with all four sponsors credited on it.',
        ],
      },
      {
        heading: 'About the game',
        body: [
          'Apex Legends is Electronic Arts’ free-to-play battle royale shooter, “where legendary characters with powerful abilities team up.” EA’s page sells it on “classic 60-person Battle Royale matches” and “deep tactical squad play,” with a roster of Legends drawn from “outlaws, soldiers, misfits, and misanthropes, each with their own set of skills.”',
          'It downloads free on PC through the EA app, Steam and the Epic Games Store, and on PlayStation 4 and 5, Xbox and Nintendo Switch.',
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Poker Tournament, January 2026`, href: '/arena/tournaments/poker-2026/' },
      { label: `${site.shortName} Battlefield 6 Competition, December 2025`, href: '/arena/tournaments/battlefield-6-2025/' },
      { label: `${site.shortName} Rocket League tournament, June 2026`, href: '/arena/tournaments/rocket-league-2026/' },
      { label: 'What a tournament sponsorship includes', href: '/partners/inventory/' },
    ],
    sources: [{ label: 'EA: Apex Legends', href: 'https://ea.com/games/apex-legends' }],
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
    about: [
      {
        heading: `The first ${site.shortName} event of 2026`,
        body: [
          `The poker tournament, set for 7 PM Central on January 24, 2026, is the first dated ${site.shortName} event of the year in this archive. Steri-Fab, Swarm Pest Control Marketing, Pest Patrol PDX and Polaris Pest Group sponsored it: the same four who had backed the Battlefield 6 Competition six weeks before, and who came back for the Apex Legends weekend in February. For Polaris, which came on as a sponsor on December 2, 2025, it was the second dated event it had put its name to.`,
          'Six days earlier, on January 18, Marcus was a guest on Insight Radio’s Pest Xperience, talking about how AI, evolving pests and smart strategies are shaping pest management in 2026.',
        ],
      },
      {
        heading: 'What this page can’t tell you',
        body: [
          'No poster for the poker night is on file here, and the record doesn’t say which variant was dealt or what app the table ran on. Nothing about the results is posted either. Game nights get announced in the Discord, so that is where to ask about this one and to hear about the next.',
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Battlefield 6 Competition, December 2025`, href: '/arena/tournaments/battlefield-6-2025/' },
      { label: `${site.shortName} Apex Legends tournament, February 2026`, href: '/arena/tournaments/apex-legends-2026/' },
      { label: 'Polaris Pest Group on this site', href: '/partners/polaris/' },
      { label: 'Marcus on Insight Radio, in the gallery', href: '/community/gallery/#podcast' },
    ],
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
    about: [
      {
        heading: 'A month instead of a night',
        body: [
          `Most ${site.shortName} events take a night or a weekend. The Old School RuneScape Ironman Challenge ran a full month, July 18 to August 18, 2025, and it was the first event in the ${site.shortName} record with three sponsors on the poster: Steri-Fab, Swarm Pest Control Marketing and Pest Patrol PDX.`,
          'It followed a run of single-night events that summer. Steri-Fab and Pest Patrol had backed the Halo 3 tournament together on June 21, and Swarm had backed the College Football night on its own on July 9. This was the first time all three were on one event.',
        ],
      },
      {
        heading: 'Ironman, by Jagex’s rules',
        body: [
          'Ironman isn’t a house rule. It is a game mode Jagex built in. Its Behind the Scenes post of September 26, 2014, announced a dedicated Ironman mode for both RuneScape and Old School and summed it up as “no trading, no grouping”: nothing used that you didn’t make yourself or take from an enemy.',
          'Jagex’s Old School new player guide, published August 12, 2025, while this challenge was still running, spells out the current rules. Ironman status can only be chosen on Tutorial Island, from Paul, the Ironman Tutor. An Ironman can’t trade with other players, buy from the Grand Exchange or pick up other players’ items off the ground.',
          'There are harder and softer versions. Hardcore Ironman adds a single life, and a Hardcore who dies drops back to a regular Ironman rather than losing the account. Group Ironman puts two to five players on a team that can trade only among themselves and shares a storage space.',
        ],
      },
      {
        heading: 'Why it suits a challenge',
        body: [
          `Everything an Ironman owns was earned on that account, which makes progress easy to compare and hard to fake. Jagex bills Old School as “the biggest retro styled MMO,” and a month gave everyone time to grind. How each account finished isn’t posted here; ask in the ${site.discord.name}.`,
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Halo 3 tournament, June 2025`, href: '/arena/tournaments/halo-3-2025/' },
      { label: `${site.shortName} College Football night, July 2025`, href: '/arena/tournaments/college-football-2025/' },
      { label: 'Steri-Fab on this site', href: '/partners/steri-fab/' },
      { label: 'Swarm Pest Control Marketing on this site', href: '/partners/swarm/' },
    ],
    sources: [
      { label: 'Jagex: BTS 119, Ironman Mode (September 26, 2014)', href: 'https://secure.runescape.com/m=news/bts-119---ironman-mode' },
      { label: 'Jagex: Old School new player guide, settings and set-up (August 12, 2025)', href: 'https://secure.runescape.com/m=news/new-player-guide-settings--set-up?oldschool=1' },
      { label: 'Jagex: Old School RuneScape', href: 'https://oldschool.runescape.com/' },
    ],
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
    about: [
      {
        heading: 'Swarm’s first event',
        body: [
          `The College Football night was set for 6 to 9 PM on July 9, 2025, with Swarm Pest Control Marketing as its one sponsor. It is the first ${site.shortName} event in the record that Swarm backed, and still the only one it backed alone.`,
          `Swarm is the Tucson, Arizona agency that markets only pest control companies. Nine days after this night it was one of three sponsors on the Old School RuneScape Ironman Challenge, and it has been on every sponsored ${site.shortName} event in the record since, through the 2026 fantasy football season. The gallery also has Marcus on stage presenting ${site.shortName} at the Swarm mastermind.`,
        ],
      },
      {
        heading: 'The night before the new game',
        body: [
          'The game was College Football 25, which EA launched on July 19, 2024, for PlayStation 5 and Xbox Series X|S with 134 FBS teams. EA’s launch page leads with Dynasty, where you create a coach and build a program and up to 32 players can share one online Dynasty, and Road to Glory, where a created student-athlete chases the Heisman. The page also lists Road to the College Football Playoff, a competitive mode played across consoles, and a Team Builder website for creating your own program.',
          'As it happened, this was the last night before the sequel. EA’s press release of May 27, 2025, set College Football 26 to launch worldwide on July 10, 2025, the day after this game night, with 136 FBS schools.',
          'The poster put a football player standing over a pack of rats, which is about as close as a football poster gets to a pest control one.',
        ],
      },
    ],
    related: [
      { label: 'Swarm Pest Control Marketing on this site', href: '/partners/swarm/' },
      { label: `${site.shortName} Old School RuneScape Ironman Challenge, July 2025`, href: '/arena/tournaments/osrs-ironman-2025/' },
      { label: `${site.shortName} Halo 3 tournament, June 2025`, href: '/arena/tournaments/halo-3-2025/' },
      { label: `Swarm and the ${site.shortName} crew, in the gallery`, href: '/community/gallery/#speaking' },
    ],
    sources: [
      { label: 'EA: Welcome to College Football 25', href: 'https://www.ea.com/news/welcome-to-college-football-25' },
      { label: 'EA: College Football 26 launches worldwide on July 10 (May 27, 2025)', href: 'https://news.ea.com/press-releases/press-releases-details/2025/EA-SPORTS-College-Football-26-Launches-Worldwide-on-July-10-Celebrating-Emerging-Stars-Real-world-Coaches-and-the-Spirit-of-College-Football/default.aspx' },
    ],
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
    about: [
      {
        heading: 'Hosted by Pest Patrol',
        body: [
          `The ${site.shortName} Halo 3 tournament ran from 6 to 10 PM on June 21, 2025, as a members-only night that Pest Patrol PDX hosted and Steri-Fab co-sponsored. It was the first event in the ${site.shortName} record that either company backed.`,
          'Both stayed on. They were two of the three sponsors on the Old School RuneScape Ironman Challenge that July, and both were behind the Battlefield 6 Competition in December 2025, the poker night in January 2026 and the Apex Legends weekend that February. Pest Patrol also sponsors the 2026 fantasy football league.',
          'Steri-Fab was on the podcast before it was on a poster. Three months before the tournament, on March 11, 2025, its vice president, Jordan Brooks, was in the first batch of the podcast’s industry interviews, talking about the product’s history and running a manufacturer.',
        ],
      },
      {
        heading: 'The recording',
        body: [
          `This is the one tournament in the archive with a full recording linked. The stream went up on the ${site.shortName} YouTube channel the same day, runs about three hours and forty minutes, and has both sponsors in its title. That is the tournament sponsorship as the sponsor inventory still lists it: the logo on the poster, shout-outs on the live stream and the sponsor’s name in the stream title and description.`,
        ],
      },
      {
        heading: 'The game',
        body: [
          'Halo 3 joined Halo: The Master Chief Collection on PC on July 14, 2020, according to Xbox Wire, with 11 campaign missions and 24 multiplayer maps. It brought an expanded Forge for building multiplayer maps and Theater for replaying matches, and the collection also carries Halo: Combat Evolved Anniversary, Halo: Reach and Halo 2: Anniversary. Microsoft’s store page lists online co-op and online multiplayer.',
        ],
      },
    ],
    related: [
      { label: 'Pest Patrol PDX on this site', href: '/partners/pest-patrol/' },
      { label: 'Steri-Fab on this site', href: '/partners/steri-fab/' },
      { label: `The ${site.shortName} podcast and its industry interviews`, href: '/community/podcast/' },
      { label: `${site.shortName} Snowrunner tournament, two weeks earlier`, href: '/arena/tournaments/snowrunner-2025/' },
    ],
    sources: [
      { label: 'Xbox Wire: Finish the Fight in Halo 3, now on PC (July 14, 2020)', href: 'https://news.xbox.com/en-us/2020/07/14/finish-the-fight-in-halo-3-now-available-for-pc-with-the-master-chief-collection/' },
      { label: 'Xbox: Halo 3', href: 'https://www.xbox.com/en-US/games/store/halo-3/9NN5X5KW23VT' },
    ],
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
    about: [
      {
        heading: 'Three events in fifteen days',
        body: [
          `The Snowrunner tournament was set for 8 PM on June 7, 2025, in the ${site.discord.name}. The poster is a truck pushing through deep snow, and no sponsor is credited for the night.`,
          `It landed in the busiest stretch of the ${site.shortName} calendar for 2025. The Helldivers 2 Kill Race took the weekend of May 24 and 25, the crew met in person for Warhammer 40,000 Kill Team in Houston on June 1, and this was six days after that. The Halo 3 tournament followed two weeks later, on June 21.`,
        ],
      },
      {
        heading: 'Trucks, mud and snow',
        body: [
          'SnowRunner, from Saber Interactive and Focus Home Interactive, came out on April 28, 2020, for PlayStation 4, Xbox One and PC through the Epic Games Store. Focus called it “the latest evolution of off-road truck driving.” Its pre-launch announcement promised 40 vehicles from brands including Western Star, Ford, Chevrolet and Freightliner, and terrain from mud and torrential water to snowbanks, ice and frozen lakes, worked through contracts and missions.',
          'It plays solo or in four-player co-op. Saber’s support FAQ now lists it on Steam, the Epic Games Store, the Microsoft Store, PlayStation 4 and 5, Xbox One, Xbox Series X|S and Nintendo Switch. Players on PC (Steam and Epic), Xbox and PlayStation can join each other’s games, while Switch and Mac players only play with others on their own platform.',
          'For people who drive a service truck all day, it is the same job with worse roads.',
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Warhammer Kill Team & painting contest, June 1, 2025`, href: '/arena/tournaments/warhammer-kill-team-2025/' },
      { label: `${site.shortName} Halo 3 tournament, June 21, 2025`, href: '/arena/tournaments/halo-3-2025/' },
      { label: `${site.shortName} Helldivers 2 Kill Race, May 2025`, href: '/arena/tournaments/kill-race-2025/' },
    ],
    sources: [
      { label: 'Focus Entertainment: SnowRunner releases today (April 28, 2020)', href: 'https://www.focus-entmt.com/uk/news/snowrunner-releases-today-with-thrilling-launch-trailer' },
      { label: 'Focus Entertainment: SnowRunner release date announced (February 18, 2020)', href: 'https://www.focus-entmt.com/en/news/snowrunner-the-sequel-to-mudrunner-gets-a-new-video-and-release-date' },
      { label: 'Saber Interactive: SnowRunner FAQ', href: 'https://support.saber.games/hc/en/snowrunner/articles/snow-runner-faq-1' },
    ],
  },
  {
    id: 'warhammer-kill-team-2025',
    seoDescription: "LTK's in-person Warhammer Kill Team tournament and painting contest, June 1, 2025, at Dragon's Lair Comics & Fantasy in Houston, backed by Nisus.",
    name: 'LTK Warhammer Kill Team & painting contest',
    when: 'June 1, 2025',
    startDate: '2025-06-01',
    game: 'Warhammer 40,000: Kill Team',
    status: 'past',
    venue: { name: 'Dragon’s Lair Comics & Fantasy', locality: 'Houston', region: 'TX' },
    summary: 'LTK’s in-person tabletop day at Dragon’s Lair Comics & Fantasy in Houston: a Kill Team tournament plus a miniature painting contest, backed by Nisus.',
    sponsors: ['nisus'],
    image: { src: '/events/warhammer-kill-team-2025.webp', width: 1000, height: 1294, alt: 'Painting contest and Warhammer 40,000 Kill Team tournament poster, Dragon’s Lair Comics & Fantasy, Houston, June 1st, 10 AM, with LTK and Nisus logos.' },
    about: [
      {
        heading: 'Off the screen for the first time',
        body: [
          `Until June 1, 2025, every ${site.shortName} tournament in the record was a video game. This one was a table and a box of miniatures. The poster set it for 10 AM that Sunday at Dragon’s Lair Comics & Fantasy in Houston, with two things on the bill: a Warhammer 40,000 Kill Team tournament and a miniature painting contest. It was the first ${site.shortName} tournament held in person.`,
          'Nisus backed it, one week after backing the Helldivers 2 Kill Race. Those are the only two events in the record with Nisus behind them, and it is credited on this site as a past backer.',
          `The next in-person milestone in the record came that October: the ${site.shortName} house at PestWorld 2025, where members from across the country met face to face.`,
        ],
      },
      {
        heading: 'How Kill Team plays',
        body: [
          'Kill Team is Games Workshop’s skirmish game set in the 41st Millennium, the setting of Warhammer 40,000. In the company’s words, “small teams of specialist operatives engage in intense, close-combat skirmish battles,” and players “roll dice and manoeuvre squads of miniatures to score points and control critical objectives.”',
          'Games Workshop’s free lite rules set a standard battle at four turning points on a killzone 30 by 22 inches, with six-sided dice doing the deciding. Those are the rules as Games Workshop publishes them now, not a record of the missions played that day.',
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Helldivers 2 Kill Race, the week before`, href: '/arena/tournaments/kill-race-2025/' },
      { label: 'Nisus on this site', href: '/partners/nisus/' },
      { label: `${site.shortName} members in Texas`, href: '/community/chapters/texas/' },
      { label: `${site.shortName} Snowrunner tournament, six days later`, href: '/arena/tournaments/snowrunner-2025/' },
    ],
    sources: [
      { label: 'Warhammer Community: Kill Team', href: 'https://www.warhammer-community.com/en-us/kill-team' },
      { label: 'Games Workshop: Kill Team lite rules (PDF)', href: 'https://assets.warhammer-community.com/eng_jul25_kt_lite_rules-jmjv4hdamy-qlsqxdf83p.pdf' },
    ],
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
    about: [
      {
        heading: 'A bug hunt for bug people',
        body: [
          'The poster’s line was “Eliminate the Terminid menace.” Sony’s page for Helldivers 2 says the Terminids “are guided solely by an instinctive urge to reproduce, spread, and destroy Democracy,” a description that will sound familiar to anyone who has worked a bad infestation. For a crew that handles pest problems for a living, the theme picked itself.',
          `The kill race took the weekend of May 24 and 25, 2025, about two months after the Fall Guys night that gave ${site.shortName} its first sponsored tournament.`,
        ],
      },
      {
        heading: 'Nisus’s first event',
        body: [
          `This was the first ${site.shortName} event Nisus backed. A week later Nisus was behind the in-person Warhammer 40,000 Kill Team day and painting contest in Houston on June 1, and those two events are its whole run in the record. It is listed here as a past backer, keeping its sponsor page and the credit on both events.`,
          `The podcast’s listing calls Chaz Estrada, Nisus’s sales rep and marketing director, one of ${site.shortName}’s earliest supporters. His industry interview, about moving from the field to the industry side, went up on November 5, 2025.`,
        ],
      },
      {
        heading: 'Helldivers 2 in brief',
        body: [
          'Helldivers 2 is a third-person co-op shooter from Arrowhead Game Studios, published by Sony Interactive Entertainment. You and up to three friends take on an alien scourge threatening Super Earth. Sony’s page gives a release date of February 8, 2024, and lists the game on PS5, PC and Xbox.',
          `The game has a place in the Discord’s sense of humour too: the memes in the gallery include two Helldivers hugging, captioned “When you find another ${site.shortName} Diver.”`,
        ],
      },
    ],
    related: [
      { label: `${site.shortName} Warhammer Kill Team & painting contest, a week later`, href: '/arena/tournaments/warhammer-kill-team-2025/' },
      { label: `${site.shortName} Fall Guys Tournament, March 2025`, href: '/arena/tournaments/fall-guys-siteone-2025/' },
      { label: 'Nisus on this site', href: '/partners/nisus/' },
      { label: 'The Discord’s finest memes', href: '/community/gallery/#memes' },
    ],
    sources: [{ label: 'PlayStation: Helldivers 2', href: 'https://www.playstation.com/en-us/games/helldivers-2/' }],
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
