/**
 * lab-hub-technology.ts: hub-only content for /lab/technology/.
 *
 * The explainers themselves live in lib/content/lab.ts. This file holds what only the index
 * page needs: how the explainers are grouped by the job they do, how their sources are counted,
 * and which backlog items have already been written under a different slug.
 *
 * Every group intro restates the explainers' own definitions (lab.ts), each of which is sourced
 * on its page. Nothing here adds a fact the explainers don't already carry.
 */

import { TECHNOLOGY, TECHNOLOGY_BACKLOG, type TechnologyTopic } from './lab';

export interface TechGroup {
  id: string;
  heading: string;
  intro: string;
  slugs: string[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'monitoring',
    heading: 'Monitoring and identification',
    intro:
      'Three of these report what reached a device. The insect and mosquito explainers are blunt about what that means: a catch is a sample, not a count of what is in the building. The fourth names a pest from a photo. Read it before you trust an accuracy figure on a sales sheet, because claims above 95% are common and usually true only of the conditions they were measured in.',
    slugs: ['remote-rodent-monitoring', 'insect-monitoring-networks', 'mosquito-surveillance-traps', 'ai-pest-identification'],
  },
  {
    id: 'inspection',
    heading: 'Inspection tools',
    intro:
      'Drones, pole cameras, borescopes, moisture meters and infrared cameras show you where to look. They do not confirm what is there. An infrared image is a temperature pattern, not termites, and a drone flown for business needs an FAA-certificated remote pilot.',
    slugs: ['drone-and-pole-camera-inspection', 'moisture-meters-and-thermal-imaging'],
  },
  {
    id: 'treatment',
    heading: 'Treatment methods and actives',
    intro:
      'Each of these comes with a trade-off the sales pitch won’t lead with. Heat kills every life stage and leaves no residual. Insect growth regulators stop immatures becoming breeding adults, but adults usually survive, so an IGR alone gives no quick knockdown. Second-generation anticoagulants can kill from one feeding and persist in tissue, which is why EPA keeps them out of consumer products.',
    slugs: ['thermal-remediation', 'bed-bug-heat-vs-chemical', 'insect-growth-regulators', 'rodenticide-formulations', 'rnai-and-biologicals'],
  },
  {
    id: 'on-site',
    heading: 'Devices and materials left on site',
    intro:
      'Hardware that stays on the account between visits. Self-resetting traps do cut service visits per kill; what they tell you about the population is a different question. Light traps add to sanitation and exclusion and replace neither. In exclusion work, gauge, mesh size and a hard, flat surface decide whether a repair holds. Foam, rubber, vinyl and plastic do not stop gnawing.',
    slugs: ['automated-bait-stations', 'insect-light-traps', 'exclusion-materials'],
  },
  {
    id: 'records',
    heading: 'Records and clearance',
    intro:
      'Paperwork with legal weight behind it. Service software can make records complete and searchable, but your state and the client’s audit scheme decide what a record must contain. A fumigant clearance reading describes the air in the room, not every void in the structure.',
    slugs: ['digital-service-records', 'fumigant-monitoring'],
  },
];

/** The explainers in each group, plus any published explainer no group claims yet. */
export function groupedTechnology(): { group: TechGroup | null; topics: TechnologyTopic[] }[] {
  const claimed = new Set(TECH_GROUPS.flatMap((g) => g.slugs));
  const out: { group: TechGroup | null; topics: TechnologyTopic[] }[] = TECH_GROUPS.map((g) => ({
    group: g,
    topics: g.slugs.map((s) => TECHNOLOGY.find((t) => t.slug === s)).filter((t): t is TechnologyTopic => Boolean(t)),
  })).filter((x) => x.topics.length > 0);
  const rest = TECHNOLOGY.filter((t) => !claimed.has(t.slug));
  if (rest.length) out.push({ group: null, topics: rest });
  return out;
}

/* ------------------------------------------------------------------ sources */

export type SourceKind = 'agency' | 'pmc' | 'patent' | 'other';

export const SOURCE_KIND_LABEL: Record<SourceKind, string> = {
  agency: 'Federal and state agency pages, regulations and statutes',
  pmc: 'Research papers on PubMed Central',
  patent: 'US patent filings',
  other: 'Journals, university extension and other publishers',
};

/** Classify a source by the site that hosts the link. Order matters: PMC and USPTO are .gov too. */
export function sourceKind(url: string): SourceKind {
  let host = '';
  let path = '';
  try {
    const u = new URL(url);
    host = u.hostname;
    path = u.pathname;
  } catch {
    return 'other';
  }
  if (host.endsWith('uspto.gov') || host === 'patents.google.com') return 'patent';
  if (host === 'pmc.ncbi.nlm.nih.gov' || (host === 'www.ncbi.nlm.nih.gov' && path.startsWith('/pmc/'))) return 'pmc';
  if (host.endsWith('.gov')) return 'agency';
  return 'other';
}

export function sourceCounts(): { kind: SourceKind; count: number }[] {
  const all = TECHNOLOGY.flatMap((t) => t.sources);
  return (Object.keys(SOURCE_KIND_LABEL) as SourceKind[])
    .map((kind) => ({ kind, count: all.filter((s) => sourceKind(s.url) === kind).length }))
    .filter((x) => x.count > 0);
}

/* ------------------------------------------------------------------ backlog */

/**
 * Backlog slugs whose explainer was published under a different slug. Without this the hub
 * listed three written explainers as "not written yet".
 */
export const BACKLOG_WRITTEN_AS: Record<string, string> = {
  'rnai-and-biological-actives': 'rnai-and-biologicals',
  'fumigation-monitoring': 'fumigant-monitoring',
  'moisture-and-wdo-detection': 'moisture-meters-and-thermal-imaging',
};

/** Display names for backlog items. Anything not listed falls back to the slug in words. */
const BACKLOG_LABEL: Record<string, string> = {
  'sensor-networks': 'Sensor networks',
  'electronic-monitoring-compliance': 'Electronic monitoring and compliance',
  'route-optimisation': 'Route optimisation',
  'canine-detection': 'Canine detection',
};

/**
 * What each queued explainer will cover, where lab.ts records a scope. Only sensor networks has
 * one: it is written as the layer under remote monitoring, not as a second monitoring explainer.
 */
const BACKLOG_SCOPE: Record<string, string> = {
  'sensor-networks':
    'The layer under remote monitoring: network coverage, gateways, battery replacement at scale, and who owns years of activity history when you change vendor.',
};

export function pendingBacklog(): { slug: string; label: string; scope?: string }[] {
  const published = new Set(TECHNOLOGY.map((t) => t.slug));
  return TECHNOLOGY_BACKLOG.filter((slug) => !published.has(slug) && !published.has(BACKLOG_WRITTEN_AS[slug] ?? '')).map(
    (slug) => ({
      slug,
      label: BACKLOG_LABEL[slug] ?? slug.replace(/-/g, ' '),
      scope: BACKLOG_SCOPE[slug],
    }),
  );
}
