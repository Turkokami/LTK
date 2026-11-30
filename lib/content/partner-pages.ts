/**
 * partner-pages.ts — the story block on individual sponsor thank-you pages (/partners/:brand/).
 *
 * Keyed by sponsor id (lib/content/sponsors.ts). Only sponsors listed here get a story; the rest
 * render the template alone. Each story is written for that sponsor alone.
 *
 * FACT RULE: these pages thank a sponsor; they never endorse one. Nothing here says what a
 * sponsor's products do or how well. Facts about the company itself may only come from the
 * company's own website, opened and linked in visible text (rel="sponsored noopener"). None were
 * added: siteone.com and polarispestgroup.com could not be reached from the build session
 * (egress proxy refused both hosts, 2026-11-30), so the only company line on each page is the
 * existing `what` from sponsors.ts. Everything below is LTK's own record of the sponsorship:
 *   - Event names, dates, formats and co-sponsors: lib/content/events-feed.ts
 *   - Discord opened 2024-12-14 and why; first video 2025-02-20; first sponsored tournament
 *     2025-03-28; #our-sponsors opened 2025-11-04; Polaris joined 2025-12-02; Battlefield 6 was
 *     backed by all four sponsors: lib/content/timeline.ts
 *   - Past backers keep their page and event credit, out of the current rotation:
 *     lib/content/sponsors.ts (`current`)
 *   - Sponsors never touch editorial, the Lab or the pest library: lib/content/sponsors.ts header,
 *     app/partners/page.tsx, app/about/sponsorship-policy/page.tsx
 *   - Sign-ups and standings live in the Discord; weekly league results post on the events page:
 *     lib/content/events-feed.ts, app/community/events/page.tsx
 *   - #our-sponsors gives each sponsor a standing post; league graphics carry "Sponsored by":
 *     app/partners/page.tsx (PLACEMENTS)
 *
 * Nisus, Steri-Fab, Pest Patrol PDX and Swarm (added 2026-11-30). Their own sites did open from
 * the build session, so each story carries a few lines about the company, taken only from the
 * pages linked in that story and opened that day: nisuscorp.com and nisuscorp.com/company-history;
 * sterifab.com (footer company name and address, Nisus representation, where it is sold);
 * pestpatrolpdx.com and its /about/ page (Oregon City office, service area, licensed in OR and WA,
 * listed services); swarmpestcontrolmarketing.com, /meet-the-team/ and /mastermind/. No product
 * performance claim was carried over from any of them. The rest comes from the repo:
 *   - Interviews with Jordan Brooks (Steri-Fab VP, 2025-03-11, 3,730 s) and Chaz Estrada (Nisus,
 *     2025-11-05, 4,014 s), and the Halo 3 stream title naming its sponsors: lib/content/podcast.ts
 *   - Nisus prize jug, Swarm partner graphic, Marcus at the Swarm mastermind:
 *     lib/content/gallery.ts (images checked)
 *   - Logos on the PestWorld House 2026 art: lib/content/events-feed.ts (pestworld-2026 image,
 *     checked) and gallery.ts (shirt back art "with sponsor logos")
 *   - Event counts per sponsor (as of 2026-11-30): computed from EVENTS in events-feed.ts.
 */

import { site } from '@/lib/site.config';
import type { SponsorStory } from '@/lib/content/community-guide';

const S = site.shortName;
const D = site.discord.name;

export const SPONSOR_STORIES: Record<string, SponsorStory> = {
  polaris: {
    label: `Sponsor since December 2025 · page written by ${S}`,
    sections: [
      {
        heading: `Polaris Pest Group and ${S}`,
        body: [
          `Polaris Pest Group came on as an ${S} sponsor on December 2, 2025. That was four weeks after #our-sponsors opened in the ${D}, the channel where each sponsor gets a standing post introducing it to every member.`,
          `Ten days later it was backing the [Battlefield 6 Competition](/arena/tournaments/battlefield-6-2025/), December 12 to 14: a weekend battle with four winners, and the first ${S} event backed by all four of its sponsors at the time, alongside [Steri-Fab](/partners/steri-fab/), [Swarm Pest Control Marketing](/partners/swarm/) and [Pest Patrol PDX](/partners/pest-patrol/).`,
        ],
      },
      {
        heading: 'What it has backed since',
        body: [
          'A poker night on January 24, 2026. An [Apex Legends](/arena/tournaments/apex-legends-2026/) tournament the weekend of February 21. A [Rocket League](/arena/tournaments/rocket-league-2026/) night on Sunday, June 28. And the [Cold War Zombies Solo Survival](/arena/tournaments/cod-zombies-solo-survival/) challenge, where one player with no backup holds off the horde and the highest round reached wins.',
          `Polaris is also one of three sponsors on the 2026 ${S} Fantasy Football league, with Swarm and Pest Patrol. The league runs the whole NFL season in the Discord, and the weekly results graphic carries a “Sponsored by” line with all three names on it.`,
        ],
      },
      {
        heading: 'Getting in on the next one',
        body: [
          `Events get announced in the ${D}, sign-ups and details are posted in the server, and full standings go up there afterwards. The fantasy league’s weekly results also post on [what’s on](/community/events/), and every past event, posters included, sits in the [tournament archive](/arena/tournaments/). Taking part costs nothing: the Discord is free to join.`,
        ],
      },
      {
        heading: 'Where the sponsorship stops',
        body: [
          'Polaris backs events. It has no hand in the Lab, the Wire, pest ID answers or forum moderation, and neither does any other sponsor; the [sponsorship policy](/about/sponsorship-policy/) spells out what money can’t buy here. The link to its website on this page is marked as a sponsored link.',
        ],
      },
    ],
  },

  siteone: {
    label: `Past backer · page written by ${S}`,
    metaDescription:
      `SiteOne Landscape Supply presented the Fall Guys night of March 28, 2025, the first ${S} tournament with a sponsor. See the poster and how it fits ${S} history.`,
    sections: [
      {
        heading: `The first ${S} tournament with a sponsor`,
        body: [
          `SiteOne Landscape Supply presented the [Fall Guys Tournament](/arena/tournaments/fall-guys-siteone-2025/) on March 28, 2025, at 6 PM Central. It was the first ${S} tournament with a sponsor behind it.`,
          `SiteOne came in early. The ${D} had opened on December 14, 2024, so techs on different routes could game together and get to know each other. The first video on the ${S} YouTube channel went up on February 20, 2025, five weeks before the tournament, and there was no sponsors channel yet: #our-sponsors didn’t open until November 2025.`,
        ],
      },
      {
        heading: 'The poster',
        body: [
          `The poster put spy-themed Fall Guys characters in front of an explosion, under the line “Win big… or die trying.” It hangs on the tournament page and in the gamer art section of [${S} in pictures](/community/gallery/#art).`,
        ],
      },
      {
        heading: 'What followed',
        body: [
          `Sponsored tournaments turned into a regular part of the ${S} calendar after that night. [Nisus](/partners/nisus/) backed a Helldivers 2 kill race in May 2025 and an in-person Warhammer Kill Team day in Houston that June. [Steri-Fab](/partners/steri-fab/), [Swarm Pest Control Marketing](/partners/swarm/), [Pest Patrol PDX](/partners/pest-patrol/) and [Polaris Pest Group](/partners/polaris/) have backed events since. The full run is in the [tournament archive](/arena/tournaments/).`,
        ],
      },
      {
        heading: 'Where SiteOne stands now',
        body: [
          'SiteOne is credited here as a past backer. Past backers keep this page and the credit on the events they supported, but they aren’t in the sponsor row on the home page or at the foot of each page. The companies backing events today are on the [partners page](/partners/).',
          'Sponsors get no say over the Lab, the Wire or the pest ID library on this site, SiteOne included, and the [sponsorship policy](/about/sponsorship-policy/) draws that line in public. The “Visit SiteOne Landscape Supply” button above is tagged as a sponsored link.',
        ],
      },
    ],
  },

  nisus: {
    label: `Past backer · page written by ${S}`,
    metaDescription:
      `Nisus backed two ${S} events in 2025: the Helldivers 2 Kill Race and the first in-person ${S} tournament, Warhammer Kill Team in Houston. See the posters.`,
    sections: [
      {
        heading: 'Two events, eight days apart',
        body: [
          `Nisus was the second company in the ${S} tournament record to put its name on an event, after [SiteOne Landscape Supply](/partners/siteone/) presented the [Fall Guys night](/arena/tournaments/fall-guys-siteone-2025/) in March 2025. Its first was the [Helldivers 2 Kill Race](/arena/tournaments/kill-race-2025/) on May 24 and 25, 2025, a weekend race billed on the poster as a chance to eliminate the Terminid menace.`,
          `Eight days later came something the crew hadn’t done before. On June 1 they met at Dragon’s Lair Comics & Fantasy in Houston for a Warhammer 40,000 [Kill Team tournament and miniature painting contest](/arena/tournaments/warhammer-kill-team-2025/), starting at 10 AM, with the Nisus logo on the poster. It was the first ${S} tournament played face to face.`,
        ],
      },
      {
        heading: 'A prize jug and a long interview',
        body: [`The Nisus name turns up twice more in the ${S} record, away from the game screen.`],
        list: [
          `A prize jug with the ${S} badge over a “Sponsored By” label and the Nisus logo. It sits in the merch section of [${S} in pictures](/community/gallery/#merch).`,
          `A 67-minute [industry interview](/community/podcast/#all-episodes) with Chaz Estrada, sales rep and marketing director at Nisus and one of ${S}’s earliest supporters, published November 5, 2025. The talk covers moving from the field to the industry side and building a personal brand.`,
        ],
      },
      {
        heading: 'The company, from its own site',
        body: [
          `Nisus describes itself on its [website](https://nisuscorp.com/) as a chemical manufacturer of pest management and wood preservative products, serving the pest control, wood preservation and building industries. Its [company history](https://nisuscorp.com/company-history) puts the founding in 1990 in Knoxville, Tennessee, traces its beginnings to 1987, and records a 2002 move to a facility at 100 Nisus Drive in Rockford, Tennessee. It says the company is privately held.`,
          `That is as far as this page goes. ${S} doesn’t test, score or recommend sponsors’ products, and the [sponsorship policy](/about/sponsorship-policy/) keeps the Lab, the Wire and pest ID answers out of reach of sponsor money. Every link to Nisus on this page is marked as a sponsored link.`,
        ],
      },
      {
        heading: 'Past backer, still on the art',
        body: [
          `Both Nisus events ran in 2025, so it is credited here as a past backer and isn’t in the sponsor row at the foot of each page. Its logo is one of seven sponsor logos on the ${S} PestWorld House art made for [PestWorld 2026](/arena/tournaments/pestworld-2026/), with Swarm, Pest Patrol, Polaris, Skyhawk Trapmate, Pest AI and Rockwell Labs. The companies backing events right now are on the [partners page](/partners/).`,
        ],
      },
    ],
  },

  'steri-fab': {
    label: `Sponsor · first backed an event in June 2025 · page written by ${S}`,
    metaDescription:
      `Steri-Fab has backed five ${S} events, from the June 2025 Halo 3 night to Apex Legends in February 2026, and its VP was an early podcast guest. See the posters.`,
    sections: [
      {
        heading: 'An interview before any poster',
        body: [
          `Steri-Fab turns up in the ${S} record three months before its first tournament. The podcast’s industry interview series started on March 11, 2025, and one of the two interviews published that day was a 62-minute talk with Jordan Brooks, vice president of Steri-Fab, about the product’s history and what running a manufacturer looks like day to day. It sits with the rest of the interviews on the [podcast page](/community/podcast/#all-episodes).`,
        ],
      },
      {
        heading: 'The five events',
        body: [`Between June 2025 and February 2026, Steri-Fab backed five ${S} events. It shared every one with at least one other sponsor.`],
        list: [
          `[Halo 3 tournament](/arena/tournaments/halo-3-2025/), June 21, 2025. A members-only night, 6 to 10 PM, hosted by Pest Patrol and streamed live on the ${S} YouTube channel under a title naming both sponsors.`,
          `[Old School RuneScape Ironman Challenge](/arena/tournaments/osrs-ironman-2025/), July 18 to August 18, 2025: a month of play, with Swarm and Pest Patrol.`,
          `[Battlefield 6 Competition](/arena/tournaments/battlefield-6-2025/), December 12 to 14, 2025. Four winners, and the first event with Steri-Fab, Swarm, Pest Patrol and Polaris all behind it.`,
          `[Poker night](/arena/tournaments/poker-2026/), January 24, 2026, at 7 PM Central.`,
          `[Apex Legends tournament](/arena/tournaments/apex-legends-2026/), the weekend of February 21, 2026.`,
        ],
      },
      {
        heading: 'Who is behind it, per its own site',
        body: [
          `The footer of the [Steri-Fab website](https://www.sterifab.com/) names Noble Pine Products Company, at a post office box in Yonkers, New York. The same site says Nisus represents Sterifab in professional pest control (Nisus has its own [page here](/partners/nisus/)) and that Sterifab is sold across the United States through distributors, in stores and on Amazon.`,
          `Nothing on this page speaks to how the product performs. ${S} thanks sponsors but doesn’t rate their products, and the Lab’s reviews and comparisons are closed to sponsor money under the [sponsorship policy](/about/sponsorship-policy/).`,
        ],
      },
      {
        heading: 'Where its name appears now',
        body: [
          `Steri-Fab is a current sponsor, so its logo is in the sponsor row at the foot of every page and on the [partners page](/partners/). It isn’t on the 2026 fantasy football league or the June 2026 Rocket League night, which Swarm, Pest Patrol and Polaris backed. New events are announced in the [${D}](discord) first, and sign-ups happen there.`,
        ],
      },
    ],
  },

  'pest-patrol': {
    label: `Sponsor · first backed an event in June 2025 · page written by ${S}`,
    metaDescription:
      `Pest Patrol PDX, a Portland-area pest control company, has backed eight ${S} events since hosting the Halo 3 night in June 2025. See every event and poster.`,
    sections: [
      {
        heading: 'A pest control company backing the crew',
        body: [
          `Pest Patrol PDX does the same kind of work ${S} members do. Its [website](https://www.pestpatrolpdx.com/) describes locally owned pest control for homes and businesses in Portland, Salem and the surrounding cities, run from an office in Oregon City, and says the company is licensed, bonded and insured in Oregon and Washington. The services it lists include general pest control, rodent exclusion, squirrel removal, attic and crawlspace restoration, and insulation replacement.`,
        ],
      },
      {
        heading: 'Eight events and counting',
        body: [
          `As of November 2026, eight ${S} events carry Pest Patrol’s name, level with Swarm for the most of any sponsor. One of them, the [Cold War Zombies Solo Survival](/arena/tournaments/cod-zombies-solo-survival/) challenge, has no date in the record: one player, no backup, and the highest round wins. The other seven, in order:`,
        ],
        steps: [
          `June 21, 2025: the [Halo 3 tournament](/arena/tournaments/halo-3-2025/). The poster billed it as hosted by Pest Patrol, 6 to 10 PM, and the night streamed live on the ${S} YouTube channel with Steri-Fab as co-sponsor.`,
          `July 18 to August 18, 2025: the [Old School RuneScape Ironman Challenge](/arena/tournaments/osrs-ironman-2025/), with Steri-Fab and Swarm.`,
          `December 12 to 14, 2025: the [Battlefield 6 Competition](/arena/tournaments/battlefield-6-2025/), the first event backed by all four sponsors of the time.`,
          `January 24, 2026: a [poker night](/arena/tournaments/poker-2026/).`,
          `The weekend of February 21, 2026: [Apex Legends](/arena/tournaments/apex-legends-2026/).`,
          `Sunday, June 28, 2026: [Rocket League](/arena/tournaments/rocket-league-2026/) at 6:30 PM Central, with Swarm and Polaris.`,
          `The 2026 NFL season: [${S} Fantasy Football](/arena/tournaments/fantasy-football-2026/), where the weekly results graphics credit Pest Patrol, Swarm and Polaris as sponsors.`,
        ],
      },
      {
        heading: 'One of the first two in #our-sponsors',
        body: [
          `The ${D} opened its #our-sponsors channel on November 4, 2025, with two introductions: Pest Patrol PDX and Swarm Pest Control Marketing. Each sponsor there keeps a standing post every member can read. Pest Patrol’s logo is also in the top row of the art made for the ${S} PestWorld House at [PestWorld 2026](/arena/tournaments/pestworld-2026/), beside Swarm and Polaris.`,
        ],
      },
      {
        heading: 'What this page is',
        body: [
          `A thank-you, written by ${S}. It doesn’t rate Pest Patrol’s work or tell anyone to hire it, and the “Visit Pest Patrol PDX” button above is a sponsored link. Sponsor money buys neither a review score nor a moderation call here; the [sponsorship policy](/about/sponsorship-policy/) has the full list.`,
        ],
      },
    ],
  },

  swarm: {
    label: `Sponsor · first backed an event in July 2025 · page written by ${S}`,
    metaDescription:
      `Swarm Pest Control Marketing has backed eight ${S} events, from a College Football 25 night in July 2025 to the 2026 fantasy football league. See the posters.`,
    sections: [
      {
        heading: 'Its first night had no co-sponsor',
        body: [
          `Swarm’s first event in the ${S} record was its alone. The [College Football 25 game night](/arena/tournaments/college-football-2025/) ran on July 9, 2025, from 6 to 9 PM, and the poster, a football player standing over a pack of rats, carried one “Sponsored by” credit: Swarm Pest Control Marketing.`,
          `Nine days later Swarm joined Steri-Fab and Pest Patrol on the month-long [Old School RuneScape Ironman Challenge](/arena/tournaments/osrs-ironman-2025/). It has shared every event since.`,
        ],
      },
      {
        heading: 'Eight in all',
        body: [
          `December 2025 brought the [Battlefield 6 Competition](/arena/tournaments/battlefield-6-2025/). A [poker night](/arena/tournaments/poker-2026/) followed on January 24, 2026, then an [Apex Legends](/arena/tournaments/apex-legends-2026/) weekend that February, each with Steri-Fab, Pest Patrol and Polaris alongside. Swarm, Pest Patrol and Polaris then backed the June 28 [Rocket League](/arena/tournaments/rocket-league-2026/) night, the [Cold War Zombies Solo Survival](/arena/tournaments/cod-zombies-solo-survival/) challenge and the 2026 season of [${S} Fantasy Football](/arena/tournaments/fantasy-football-2026/). That makes eight events as of November 2026, tied with Pest Patrol for the most of any sponsor.`,
        ],
      },
      {
        heading: 'Outside the tournament schedule',
        list: [
          `When #our-sponsors opened in the ${D} on November 4, 2025, Swarm was one of the first two companies it introduced, alongside Pest Patrol PDX.`,
          `A graphic that bills the ${S} Podcast and Swarm as official partners hangs in the partners section of [${S} in pictures](/community/gallery/#partners).`,
          `The same gallery shows Marcus Scruggs on stage presenting ${S} at the Swarm Pest Control Marketing mastermind, in the [on stage](/community/gallery/#speaking) section.`,
        ],
      },
      {
        heading: 'About Swarm, from its own site',
        body: [
          `Swarm’s [website](https://www.swarmpestcontrolmarketing.com/) lists website design, local SEO, Google Ads and social media marketing for pest control businesses, and its [team page](https://www.swarmpestcontrolmarketing.com/meet-the-team/) names Wyatt Chambers as founder. Its [mastermind page](https://www.swarmpestcontrolmarketing.com/mastermind/) describes a group for pest control business owners that meets in monthly virtual sessions, with one in-person, two-day intensive each year.`,
          `This page doesn’t judge how well any of that works. ${S} wrote it to thank a sponsor, every link to Swarm here is marked as sponsored, and the [sponsorship policy](/about/sponsorship-policy/) spells out what sponsor money can’t touch, starting with the Lab.`,
        ],
      },
    ],
  },
};

export function getSponsorStory(id: string): SponsorStory | undefined {
  return SPONSOR_STORIES[id];
}
