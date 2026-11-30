/**
 * about-team.ts — long-form profile copy for individual /about/team/:slug/ pages.
 *
 * Attached to a person through the optional `profile` field in lib/content/people.ts, and
 * rendered by app/about/team/[slug]/page.tsx only when that person has one. Never shared
 * between people: each profile is written for its person alone.
 *
 * FACT RULE: nothing here goes beyond the repo's own record of the person. No credential,
 * employer or history is added. Sources for Marcus Scruggs (written 2026-11-30):
 *   - Discord opened 2024-12-14 and why; first video 2025-02-20; first sponsored tournament
 *     2025-03-28; interview series 2025-03-11; Insight Radio 2026-01-18; Professional Pest
 *     Controller issue 123, 2026-06-29; Season 2 opened 2026-07-07; career day and college fair
 *     in 2026: lib/content/timeline.ts
 *   - Founded 1 January 2025 (the owner's date): lib/site.config.ts (`founded`)
 *   - Guest appearances, dates, lengths and topics: lib/content/podcast.ts (EPISODES)
 *   - Show name, host name, first episode: lib/content/podcast.ts (LTK_SHOW)
 *   - Career day table and slides, Swarm mastermind stage: lib/content/gallery.ts
 *   - Week 1 fantasy score: lib/content/events-feed.ts (fantasy-football-2026). Marcus is the one
 *     member the site names (events-feed.ts header).
 * The bio itself (ten-plus years, food safety, audits, sanitation, public health, certified
 * applicator) stays in people.ts and is only pointed to here, never extended.
 */

import { site } from '@/lib/site.config';
import { LTK_SHOW } from '@/lib/content/podcast';
import { formatMilestoneDate } from '@/lib/content/timeline';
import type { GuideSection } from '@/lib/content/community-guide';

const S = site.shortName;
const D = site.discord.name;

export const MARCUS_PROFILE: GuideSection[] = [
  {
    heading: `How ${S} started`,
    body: [
      `Marcus set up the ${D} on December 14, 2024, so techs working different routes could game together and get to know each other. He dates ${S} itself from ${formatMilestoneDate(site.founded)}. The first video went up on the YouTube channel on February 20, 2025, and five weeks later, on March 28, the server ran its first sponsored tournament, a [Fall Guys night](/arena/tournaments/fall-guys-siteone-2025/).`,
      'In May 2025, as a working pest technician, he sat down with the Kill Line Pest Control channel for a 100-minute conversation about building an online home where pest pros can meet, talk shop and game together. That one is among the videos further down this page.',
    ],
  },
  {
    heading: 'Food sites, audits and sanitation',
    body: [
      `On Pest Perspectives episode 36, published October 1, 2025, he spent 68 minutes on the specialty in his bio: commercial pest control in food sites, covering audits, sanitation and why the work matters for public health. The episode also gets into how ${S} brings pest control and gaming together in one community.`,
    ],
  },
  {
    heading: 'Interviews elsewhere',
    body: ['Beyond those two, he has been a guest in three more places:'],
    list: [
      `Main Street Mogul, October 22, 2025: an eleven-minute conversation about ${S} on Jared LaJaunie’s channel.`,
      'Insight Radio’s Pest Xperience, January 18, 2026: how AI, evolving pests and smart strategies are shaping pest management in 2026.',
      `Professional Pest Controller, June 29, 2026: “[Licensed to connect](https://ppconline.org/ppc123/licensed-to-connect),” an interview about how ${S} works, in issue 123 of the British Pest Control Association’s magazine.`,
    ],
  },
  {
    heading: 'Behind the mic',
    body: [
      `On his own show, ${LTK_SHOW.name}, he goes by ${LTK_SHOW.host}. The first episode, “${LTK_SHOW.firstEpisode.title},” came out on ${formatMilestoneDate(LTK_SHOW.firstEpisode.released)}. The industry interview series began on March 11, 2025, and Season 2 opened live on July 7, 2026, with a debate over how much access homeowners should have to professional pest control products. Every episode is on the [podcast page](/community/podcast/).`,
    ],
  },
  {
    heading: 'Off the screen',
    body: [
      `In 2026 ${S} took the trade into schools, at a middle school career day and a college and career fair. The [gallery](/community/gallery/#outreach) shows Marcus at the ${S} table at the career day, with live traps, mouse traps and a crocheted rat dissection, next to slides pitching pest control as a job that pays without college debt.`,
      `He has also presented ${S} on stage at the [Swarm Pest Control Marketing](/partners/swarm/) mastermind, and he plays as well as organizes: in week 1 of the 2026 [${S} fantasy football league](/arena/tournaments/fantasy-football-2026/), his team posted the top score of the week, 177.66 points.`,
    ],
  },
];
