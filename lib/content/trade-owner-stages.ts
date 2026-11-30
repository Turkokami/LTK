/**
 * trade-owner-stages.ts: groups the owner topics on /trade/owners/ by the point in a
 * company's life when an owner usually needs them, with a short, sourced lead-in per stage.
 *
 * Every fact in a lead-in is restated from the topic it introduces (lib/content/owner-topics.ts,
 * researched 2026-09-30), and every citation must be one of that topic's own listed sources.
 * The check at the bottom fails the build if a citation drifts from its topic, or if a stage
 * points at a topic slug that no longer exists.
 */

import { OWNER_TOPICS } from './owner-topics';

export interface OwnerStage {
  id: string;
  heading: string;
  /** Plain-language lead-in. Facts restated from the topics below, nothing new. */
  body: string;
  topics: string[];
  /** Outbound primary sources for the lead-in, each taken from one of `topics`' own sources. */
  cites: { topic: string; url: string }[];
}

export const OWNER_STAGES: OwnerStage[] = [
  {
    id: 'first-hire',
    heading: 'Before your first hire',
    body: 'The first employee changes your paperwork overnight. Section 2 of the I-9 is due within 3 business days of the first paid day, and covered employees get overtime after 40 hours in a workweek even when they are paid on commission, unless a narrow exemption fits. On the insurance side, most state business licences come with a proof-of-insurance requirement, and Texas and Alabama both require the policy to cover property in your care, custody or control, which is the building you are treating.',
    topics: ['hiring-your-first-technician', 'business-insurance'],
    cites: [
      {
        topic: 'hiring-your-first-technician',
        url: 'https://www.uscis.gov/i-9-central/completing-form-i-9/completing-section-2-employer-review-and-attestation',
      },
      { topic: 'hiring-your-first-technician', url: 'https://www.dol.gov/agencies/whd/overtime' },
      { topic: 'business-insurance', url: 'https://admincode.legislature.state.al.us/api/rule/80-10-9-.28' },
    ],
  },
  {
    id: 'trucks-and-records',
    heading: 'Once the trucks are rolling',
    body: 'Most service trucks can run under DOT’s Materials of Trade exception, which caps what a vehicle carries at 440 pounds aggregate gross weight; past the limits, full hazmat rules can follow. Every application then leaves a record. The federal floor is restricted-use records kept at least two years, and some states, South Carolina and Florida among them, cover every application. Termite records can run longer: South Carolina wants five years or the life of the warranty, whichever is longer.',
    topics: ['vehicles-and-hazmat', 'pesticide-recordkeeping'],
    cites: [
      {
        topic: 'vehicles-and-hazmat',
        url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-C/part-173/subpart-A/section-173.6',
      },
      { topic: 'pesticide-recordkeeping', url: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-E/part-171' },
    ],
  },
  {
    id: 'crew-safety',
    heading: 'Keeping the crew safe',
    body: 'OSHA’s general industry rules apply to a pest company, starting with a written hazard communication program and a PPE hazard assessment, plus a full respirator program wherever respirators are required. One EPA rule usually does not apply: the Worker Protection Standard excludes pesticide use that is not directly related to producing agricultural plants, and it names structural pest control.',
    topics: ['osha-for-pest-companies'],
    cites: [
      {
        topic: 'osha-for-pest-companies',
        url: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-Z/section-1910.1200',
      },
      {
        topic: 'osha-for-pest-companies',
        url: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-E/part-170/subpart-C/section-170.303',
      },
    ],
  },
  {
    id: 'changing-hands',
    heading: 'When the company changes hands',
    body: 'The big buyers are active. Rollins reported 94 acquisitions over three years, 26 of them in 2025. What they pay for is customers they can keep, and the deal can stall on the licence: some states tie the business licence to a qualified person, so if the seller is that person, settle who qualifies after closing before anyone signs.',
    topics: ['buying-and-selling-a-company'],
    cites: [
      {
        topic: 'buying-and-selling-a-company',
        url: 'https://www.sec.gov/Archives/edgar/data/84839/000008483926000008/rol-20251231.htm',
      },
    ],
  },
];

// Fail loudly if a stage drifts from the topics it summarises.
for (const stage of OWNER_STAGES) {
  for (const slug of stage.topics) {
    if (!OWNER_TOPICS.some((t) => t.slug === slug)) {
      throw new Error(`Owner stage "${stage.id}" lists unknown topic "${slug}"`);
    }
  }
  for (const c of stage.cites) {
    const topic = OWNER_TOPICS.find((t) => t.slug === c.topic);
    if (!stage.topics.includes(c.topic) || !topic?.sources.some((s) => s.url === c.url)) {
      throw new Error(`Owner stage "${stage.id}" cites ${c.url}, which is not a source of "${c.topic}"`);
    }
  }
}

/** Label for a cited URL, read from the topic's own source list. */
export function citeLabel(topicSlug: string, url: string): string {
  const topic = OWNER_TOPICS.find((t) => t.slug === topicSlug);
  return topic?.sources.find((s) => s.url === url)?.label ?? url;
}
