/**
 * trade-start-hub.ts — copy for the /trade/start/ hub only (not the [state] template).
 *
 * Every figure here is restated from lib/content/start-company.ts, which carries the agency
 * citations and START_VERIFIED_ON. Nothing new is introduced: if a cell or sentence can't be
 * traced to that file's record for the state it names, it doesn't belong here. When a figure
 * changes in start-company.ts, change it here too (the page links each row to the agency source
 * listed first in that state's `citations`).
 */

import type { GuideSection } from '@/lib/content/community-guide';

/** One comparison row per researched state, keyed by state code. Short on purpose. */
export interface StartHubRow {
  code: string;
  /** Regulator and the name of the company licence. */
  licence: string;
  fee: string;
  qualifier: string;
  insurance: string;
}

export const START_HUB_ROWS: StartHubRow[] = [
  {
    code: 'TX',
    licence: 'Texas Department of Agriculture, Structural Pest Control Service: Commercial Business License',
    fee: '$300, plus $125 per apprentice registered on the application',
    qualifier: 'A responsible certified applicator, who can serve only one business at a time',
    insurance: '$500,000 bodily injury and property damage, $1,000,000 aggregate',
  },
  {
    code: 'WA',
    licence: 'Washington State Department of Agriculture: Commercial Applicator licence, a joint company and individual licence',
    fee: '$250, plus $27 per apparatus after the first',
    qualifier: 'The person who makes application decisions; the agency states no experience rule',
    insurance: '$50,000 public liability and $50,000 property damage, or a $100,000 surety bond',
  },
  {
    code: 'FL',
    licence: 'Florida Department of Agriculture and Consumer Services: pest control business license',
    fee: '$300, plus $10 per employee ID card',
    qualifier: 'A full-time certified operator in charge, certified in every category the business performs',
    insurance: '$250,000 and $500,000 split limits for bodily injury and for property damage, or $500,000 combined single limit',
  },
  {
    code: 'CA',
    licence: 'Structural Pest Control Board: company registration',
    fee: '$120',
    qualifier: 'A qualifying manager licensed as an Operator in each branch, for no more than two companies',
    insurance: '$500,000 bodily injury and $500,000 property per occurrence, plus a $12,500 bond and workers’ comp',
  },
  {
    code: 'SC',
    licence: 'Clemson University Department of Pesticide Regulation: Pest Control Business License',
    fee: '$200 a year ($150 business, $50 DCA), valid through December 31',
    qualifier: 'A Designated Certified Applicator in Category 7A, full time at one location',
    insurance: '$100,000 combined single limit general liability, deductible no higher than $1,000',
  },
];

export const START_HUB_QUICK_ANSWER = {
  question: 'What do you need to start a pest control company?',
  answer:
    'In each of the five states researched (Texas, Washington, Florida, California and South Carolina), the business needs its own licence or registration from the state pest control regulator. The application has to name a licensed person who qualifies the company, and the business must carry liability insurance at or above a state minimum, or in Washington a surety bond instead.',
  fact: 'Company licence fees across the five run from $120 to register with California’s Structural Pest Control Board to $300 in Texas and Florida.',
};

/** Long-form sections under the comparison table. Links go to existing routes only. */
export const START_HUB_SECTIONS: GuideSection[] = [
  {
    heading: 'Line up the qualifying person first',
    body: [
      'The licensed person the company rests on is the slowest piece to put in place, so start there. Washington is the only one of the five where the agency states no experience requirement: that person passes the Laws & Safety exam plus a category exam for each kind of work, or holds a reciprocal licence. The other four want time in the trade, or a degree in its place. The exams themselves are covered in the [state licensing guides](/academy/licensing/).',
    ],
    list: [
      '[Texas](/trade/start/texas/): a technician licence held at least six months plus 12 of the last 24 months working under a licensed certified applicator, or a biological-science degree, or 12 of the past 24 months of verifiable pest control work. Then the General Standards exam and a category exam, both at 70%.',
      '[Florida](/trade/start/florida/): three years as a service employee of a licensee in the category, one of them in Florida in the year before applying. A qualifying degree with 20 or more semester hours of advanced training cuts that to one year.',
      '[California](/trade/start/california/): a Field Representative licence held for one year (Branches 1 and 2) or two years (Branch 3), and two or four years with a registered California company, counting 1,600 field hours as a year.',
      '[South Carolina](/trade/start/south-carolina/): two years of verifiable pest control experience or a four-year natural-sciences degree, documented on the DCA Verifiable Experience form.',
    ],
  },
  {
    heading: 'The licence leans on one person',
    body: [
      'Every one of these states ties the company to a named, licensed person, and most limit how far that person can stretch. In Texas one certified applicator can be the responsible applicator for only one business at a time, and if that person leaves you need a replacement on file before you keep working. California caps a qualifying manager at two registered companies. South Carolina assigns its Designated Certified Applicator full time to one location. Florida’s operator in charge has to be a full-time employee whose primary occupation is with the licensee. In [Washington](/trade/start/washington/), changing that person means a new Commercial Applicator application.',
      'If you’re the tech being asked to qualify somebody else’s company, read those rules before you sign anything. Your licence is the one on the paperwork.',
    ],
  },
  {
    heading: 'Insurance gets filed, not just bought',
    body: [
      'Each state sets a floor, and most want the proof on the agency’s own paperwork. In Texas your agent files form ALS-1101, the only form the department accepts, and the care, custody and control exclusion has to be deleted from the policy. Washington wants its insurance certificate or bond form on file before a new licence is issued, and starts suspension if coverage lapses. California takes the evidence on the Board’s own Certificate of Insurance, with 10 days’ cancellation notice to the Board, and a certificate of deposit won’t do instead. In South Carolina the insurer completes the Evidence of Financial Responsibility form. Florida writes its minimums into statute, at s.482.071(4).',
      'Tell your agent which state form you need when you ask for the quote, not after the policy is bound. The [business insurance guide](/trade/owners/business-insurance/) covers the rest of what an owner carries.',
    ],
  },
  {
    heading: 'Branches and WDO reports add paperwork',
    body: [
      'A second office is a licensing event in most of these states. Texas wants a separate business licence for each location, branches included. Florida licenses each business location, California registers branch offices separately, and South Carolina needs a DCA at each location with the licence displayed there. Washington wants new branches, DBAs and locations reported within 30 days.',
      'Real-estate wood-destroying organism inspections run on their own track. Washington licenses them as a separate Structural Pest Inspection company with its own coverage. Florida adds errors and omissions cover or a bond of at least $250,000 per occurrence and $500,000 aggregate, or a verified net worth of $500,000. California wants reports on a Board-approved form, filed with the Board within 10 business days, and three years of records kept.',
    ],
  },
  {
    heading: 'After the licence issues',
    body: [
      'Texas wants each new hire registered with the business licence within 10 days, and South Carolina wants changes to your DCA, their insurance or your location reported within ten days. Washington renews every year, and South Carolina’s licence runs out on December 31. Hiring, vehicles and recordkeeping once you’re open are in [running the business](/trade/owners/).',
    ],
  },
];
