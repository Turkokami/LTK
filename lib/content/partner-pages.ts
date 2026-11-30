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
};

export function getSponsorStory(id: string): SponsorStory | undefined {
  return SPONSOR_STORIES[id];
}
