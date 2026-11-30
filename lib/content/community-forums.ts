/**
 * community-forums.ts — long-form guides for individual forum category pages.
 *
 * Keyed by FORUM_CATEGORIES slug (lib/content/hubs.ts). Only categories listed here get a guide;
 * the rest render the template alone. Each guide is written for its own category. Do not copy a
 * guide across categories with the nouns swapped: that is the scaled boilerplate this file exists
 * to avoid.
 *
 * SOURCES for every claim below (no invented rules, counts or quotes):
 *   - Discord channel blurbs: site.discord.channels (lib/site.config.ts)
 *   - Who is in the room, open invite, free: app/join/page.tsx (owner questionnaire 2026-09-29)
 *   - House rules (off-label advice, disagreements, promotion, job posts, privacy):
 *     app/about/code-of-conduct/page.tsx
 *   - Photo tip and the flea viewing-angle note: PHOTO_ID_TIP and ID_NOTES in lib/content/community.ts
 *   - "General pest is the category most technicians license in first": lib/content/exam-prep.ts
 *   - Supervision rules differ by state; South Dakota allows no supervised applications:
 *     lib/content/state-research.ts (SD notes and the state category notes)
 *   - Member pricing and pay reports, incl. the Jan 2025 #job-board pay thread: PRICING_TALK and
 *     PAY_TALK in lib/content/community.ts; framing from app/trade/pay-and-pricing/page.tsx
 *   - Job leads are leads, not verified listings; board postings carry a pay range:
 *     app/trade/jobs/page.tsx
 *   - Owner guides and their sources: lib/content/owner-topics.ts
 *   - Starting a company covers TX, WA, FL, CA, SC: lib/content/start-company.ts
 *   - Software guides: lib/content/software.ts
 *   - Member content is paraphrased, dated and credited to a role: lib/content/community.ts header
 */

import { site } from '@/lib/site.config';
import type { FORUM_CATEGORIES } from '@/lib/content/hubs';
import { PHOTO_ID_TIP } from '@/lib/content/community';
import type { ForumGuide } from '@/lib/content/community-guide';

type ForumSlug = (typeof FORUM_CATEGORIES)[number]['slug'];

const D = site.discord.name;

export const FORUM_GUIDES: Partial<Record<ForumSlug, ForumGuide>> = {
  rookies: {
    metaTitles: ['Rookies forum: questions from new pest control techs', 'Rookies forum for new pest control techs'],
    metaDescription: `Questions from new pest control techs: licensing exams, pest ID, reading the label, gear and pay. Ask them now in the ${D}, free to join.`,
    intro:
      `Rookies is for your first year or two on a route, and for anyone working toward a first licence. ` +
      `Bring the question you’d feel silly asking on the truck. Members of the ${D} range from first-year techs to veterans, ` +
      `and rookie questions are one of the things people bring in.`,
    sections: [
      {
        heading: 'Start with your state’s licence',
        body: [
          'Every state runs its own licensing, with its own categories, exams and renewal rules. Find yours under [licensing requirements, state by state](/academy/licensing/), then work through [exam prep by category](/academy/exam-prep/). General pest is the category most technicians license in first.',
          'What you’re allowed to do before your own licence comes through depends on the state too. Some let a new hire work under a certified applicator’s direct supervision. South Dakota doesn’t allow supervised applications at all: everyone applying needs their own licence. Ask your manager which rule you’re working under, then check it against your state’s page.',
          'Once you’re licensed, the clock starts on continuing education. [CEU requirements](/academy/ceu/) shows the hours each state asks for, by category.',
        ],
      },
      {
        heading: 'The label is the law',
        body: [
          'New techs get handed a lot of advice. If a rate, a mix or a use site someone suggests doesn’t match the product label, the label wins, whether the advice came from a thread, the Discord or the person who trained you.',
          'Under the [house rules](/about/code-of-conduct/), off-label or unlicensed advice gets called out, and taken down if it needs to be, because acting on it can cost someone their licence or hurt somebody.',
        ],
      },
      {
        heading: 'How to ask so you get a real answer',
        list: [
          'Say what state you work in and what kind of account it is: a house, a restaurant, a warehouse. The right answer often changes with both.',
          `For an ID, post the whole bug. ${PHOTO_ID_TIP} Members point out that you usually see fleas from above on the job, while nearly every reference photo is a side view, so a top shot helps.`,
          'Name the product and formulation you used or plan to use. “I sprayed something” only gets you guesses.',
          'Say what you already tried and what you found on the follow-up.',
          'Arguing technique is fine. Keep it about the work: if it turns personal, the people involved get separated.',
        ],
      },
      {
        heading: 'Where to learn between questions',
        list: [
          'The [pest ID library](/academy/pest-id/) has field photos from members’ routes and ID notes the community has confirmed, like telling an ant from a termite by its antennae, wings and waist.',
          'Group training in the Discord runs study groups for the licensing exam, CEU sessions and hands-on technique walkthroughs.',
          '[Resources the crew recommends](/academy/resources/) lists the podcasts, courses and lookup tools members point each other to.',
          'Still deciding where you want to end up? [Every field in pest control](/fields/) explains what each line of work involves and who licenses it.',
        ],
      },
      {
        heading: 'Gear, pay and the next job',
        body: [
          'Before you spend your own money on a backpack sprayer or boots, see what members actually run on [crew picks](/lab/crew-picks/). Those are member reports with a date on each, not lab tests.',
          '[Pay and pricing talk](/trade/pay-and-pricing/) shows what members have posted about pay, next to national BLS figures. Each number is one member’s market on one date, so use it to start a conversation, not to negotiate an offer.',
          'Job leads get posted in #job-board in the Discord and collected on [the jobs page](/trade/jobs/). They’re leads, not verified listings, so confirm with whoever posted one that the role is still open.',
        ],
      },
    ],
  },

  'owners-operations': {
    metaTitles: ['Owners and operations forum for pest control companies', 'Owners and operations forum for pest control'],
    metaDescription: `Pest control owners and managers on pricing, hiring, insurance, records and software. Ask now in the ${D}, where competitors share the room.`,
    intro:
      `Owners and operations is for the people who run the business side: owner-operators, branch and operations managers, ` +
      `and techs getting ready to go out on their own. In the ${D}, the business and sales channel is where owners and ` +
      `managers compare real numbers on pricing, hiring, routing and marketing. Competitors share the room, and the house rules welcome them.`,
    sections: [
      {
        heading: 'Pricing, with the context attached',
        body: [
          'Members have posted what they charge for specialty work: an hourly rate for height work, a trapping setup for squirrels on a steep roof, and a termite bait-versus-liquid comparison. They’re on [pay and pricing talk](/trade/pay-and-pricing/), each with the month it was posted.',
          'A price without a region, a job type and a date doesn’t travel, because pricing swings hard by market and season. When you post a number, give all three, round it if you like, and leave customer names out.',
        ],
      },
      {
        heading: 'Running the company',
        body: [
          'The [running the business](/trade/owners/) guides are researched against agency pages, regulations and court rulings, and each one lists its sources:',
        ],
        list: [
          '[Hiring your first technician](/trade/owners/hiring-your-first-technician/): what to get right before a new tech treats a single account.',
          '[Insurance a pest control company carries](/trade/owners/business-insurance/): the policies the work calls for.',
          '[Hauling pesticides](/trade/owners/vehicles-and-hazmat/): the DOT and state rules for service trucks that carry product.',
          '[Pesticide application records](/trade/owners/pesticide-recordkeeping/): what to keep and for how long.',
          '[OSHA basics](/trade/owners/osha-for-pest-companies/): which OSHA rules apply, and whether the Worker Protection Standard does.',
          '[Buying or selling a company](/trade/owners/buying-and-selling-a-company/): what buyers look at and what trips deals up.',
        ],
      },
      {
        heading: 'Starting from scratch',
        body: [
          'Opening a company means a business licence of its own, separate from anyone’s applicator licence, plus a certified person named as responsible for it and whatever insurance or bond the state sets. [Going out on your own](/trade/start/) lays those out with sources for Texas, Washington, Florida, California and South Carolina. The [ownership field guide](/fields/ownership/) and the [management field guide](/fields/management/) cover the route into each job.',
        ],
      },
      {
        heading: 'Hiring, software and the back office',
        body: [
          'Recruiting has to stay industry-related, and job posts go in #job-board. Postings on the site’s [jobs board](/trade/jobs/) carry a pay range, no “competitive salary”. Pay is a live argument among members: one #job-board thread in January 2025 worked out that paying unlicensed new hires $5 an hour more than a licensed tech comes to roughly $9,600 a year, and used it to make the case for pay transparency.',
          '[Pest control software, side by side](/lab/software/) has guides to PestPac, FieldRoutes, GorillaDesk, Briostack, ServSuite, Pocomos, Jobber and Housecall Pro. Ask in the Discord what members run, and what they’d change, before you sit through a sales demo.',
        ],
      },
      {
        heading: 'What stays in the room',
        body: [
          `Putting real numbers in front of competitors takes some trust, so here is how it works. The rules of record are ${site.community.rulesLiveIn}, and what gets said there stays there. This site never quotes the Discord word for word and never names a member who hasn’t chosen to be named. When a member’s figure does appear here, it’s paraphrased, dated and credited to a role, such as “${site.shortName} member”, not a person.`,
        ],
      },
    ],
  },
};

export function getForumGuide(slug: string): ForumGuide | undefined {
  return FORUM_GUIDES[slug as ForumSlug];
}
