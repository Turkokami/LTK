import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { StateGrid } from '@/components/site/StateGrid';
import { DiscordButton } from '@/components/community/Discord';
import { PUBLISHED_STATES, STATES } from '@/lib/content/states';
import { abs, site } from '@/lib/site.config';
import { EDITOR } from '@/lib/content/editorial';

/**
 * /academy/licensing/ — index for geo layer 1. Only verified states have licensing pages;
 * the rest are listed so the reader can see where their state stands and ask in the Discord.
 *
 * The licence-type notes and the five-state table are written for this hub only. Federal facts
 * come from EPA and 40 CFR 171.201 and the California DPR line from DPR's QAL packet, all opened
 * on VERIFIED_ON; the state cells come from the verified records in lib/content/states.ts and
 * lib/content/start-company.ts (agency-sourced, dated there), plus TDA and SPCB pages opened the
 * same day.
 */

const PATH = '/academy/licensing/';
const VERIFIED_ON = '2026-11-30';

const COMPARE: { slug: string; name: string; regulator: string; work: string; qualifier: string }[] = [
  {
    slug: 'texas',
    name: 'Texas',
    regulator: 'Texas Department of Agriculture, Structural Pest Control Service',
    work: 'Seven categories, from PC (pest control) and TC (termite control) to WP (wood preservation)',
    qualifier: 'A responsible certified applicator, tied to one business location',
  },
  {
    slug: 'california',
    name: 'California',
    regulator: 'Structural Pest Control Board, Department of Consumer Affairs',
    work: 'Three branches: 1 fumigation, 2 general pest, 3 termites and other wood-destroying organisms',
    qualifier: 'A qualifying manager holding an Operator licence, who can qualify no more than two companies',
  },
  {
    slug: 'florida',
    name: 'Florida',
    regulator: 'Florida Department of Agriculture and Consumer Services (Chapter 482 F.S.)',
    work: 'Four categories: GHP, WDO, L&O and FUM',
    qualifier: 'A full-time certified operator in charge, certified in every category sold',
  },
  {
    slug: 'washington',
    name: 'Washington',
    regulator: 'Washington State Department of Agriculture, Pesticide Management Division',
    work: 'Licence types (Commercial Applicator, Commercial Operator, Structural Pest Inspector and others), with categories under each',
    qualifier: 'The Commercial Applicator, licensed jointly with the company',
  },
  {
    slug: 'south-carolina',
    name: 'South Carolina',
    regulator: 'Clemson University, Department of Pesticide Regulation',
    work: 'Numbered categories; structural work is 7A and structural fumigation 7B',
    qualifier: 'A Designated Certified Applicator, assigned full time to one location',
  },
];

const SOURCES: { label: string; url: string }[] = [
  {
    label: 'EPA: Certification standards for pesticide applicators',
    url: 'https://epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators',
  },
  {
    label: '40 CFR 171.201: Requirements for noncertified applicators under direct supervision (Cornell LII)',
    url: 'https://www.law.cornell.edu/cfr/text/40/171.201',
  },
  {
    label: 'TDA SPCS: Technician and Apprentice Licensing',
    url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Licensing/SPCS-Technician-and-Apprentice-Licensing',
  },
  { label: 'SPCB: How do I become licensed?', url: 'https://www.pestboard.ca.gov/howdoi/lic.shtml' },
  {
    label: 'DPR: Qualified Applicator License packet (PDF)',
    url: 'https://www.cdpr.ca.gov/wp-content/uploads/2025/06/qal.pdf',
  },
];

export const metadata: Metadata = pageMeta({
  title: 'Pest control licensing requirements by state',
  description:
    'How pest control licensing works state by state: the agency, licence categories, exams and renewal rules, verified against each state agency and dated.',
  path: PATH,
});

export default function LicensingIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy/' },
    { name: 'Licensing', href: PATH },
  ];
  const graph = buildGraph({
    path: PATH,
    pageType: 'CollectionPage',
    crumbs,
    primary: [
      {
        '@type': 'ItemList',
        '@id': `${abs(PATH)}#states`,
        name: 'Pest control licensing requirements by state',
        numberOfItems: PUBLISHED_STATES.length,
        itemListElement: PUBLISHED_STATES.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${s.name} pest control licensing`,
          url: abs(`/academy/licensing/${s.slug}/`),
        })),
      },
    ],
  });
  const pending = STATES.filter((s) => !PUBLISHED_STATES.includes(s));

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-8">
        <p className="eyebrow mb-3">Academy &middot; Licensing</p>
        <h1 className="display mb-6 max-w-[18ch]">Licensing requirements, state by state</h1>

        <div className="mb-12 max-w-[52rem]">
          <QuickAnswer
            question="How do you get a pest control license?"
            answer={
              <>
                Structural pest control is licensed by each state, usually through its department
                of agriculture or a dedicated pest control board. Most states split the licence
                into categories such as general pest, termite and fumigation, require an exam for
                each, and set their own renewal cycle and continuing-education rules.
              </>
            }
            fact="EPA: federal law requires anyone who applies or supervises the use of restricted use pesticides to be certified, and the federal minimum age for certification is 18."
            verifiedOn={VERIFIED_ON}
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <section aria-labelledby="types" className="mb-14 max-w-[62rem]">
          <h2 id="types" className="h2 mb-3">
            The licence types you will run into
          </h2>
          <p className="prose-bulletin">
            Every state names them differently, and not every state has every rung. The licences
            you meet still fall into four kinds, from a supervised trainee up to the company
            itself.
          </p>
          <dl className="prose-bulletin mt-4 space-y-5">
            <div>
              <dt className="font-sans font-semibold text-ink">Apprentice or trainee</dt>
              <dd className="m-0">
                Works under a licensed person while training. Texas registers apprentices within 10
                days of hire and does not let them work without a licensed applicator physically
                present until their training is done. Where a restricted-use product is involved,
                the federal floor in{' '}
                <a href="https://www.law.cornell.edu/cfr/text/40/171.201" target="_blank" rel="noopener noreferrer">
                  40 CFR 171.201
                </a>{' '}
                applies to anyone using it uncertified under supervision: at least 18 years old,
                trained within the last 12 months, and able to reach the certified applicator
                immediately.
              </dd>
            </div>
            <div>
              <dt className="font-sans font-semibold text-ink">Technician or applicator</dt>
              <dd className="m-0">
                The individual licence a route technician typically works under. Texas calls it a
                technician licence and issues it per category passed. In California the Board&rsquo;s
                entry-level Applicator licence covers Branch 2 and Branch 3 only, and it can be used
                only while working for a registered company.
              </dd>
            </div>
            <div>
              <dt className="font-sans font-semibold text-ink">Certified applicator or operator</dt>
              <dd className="m-0">
                The senior individual credential, and the one that often asks for experience or a
                degree before the exam. Texas wants six months as a technician plus 12 of the last
                24 months under a certified applicator, or a qualifying degree. Florida wants three
                years as a service employee in the category, at least one in Florida, before you can
                sit the certified operator exam.
              </dd>
            </div>
            <div>
              <dt className="font-sans font-semibold text-ink">Business licence and its qualifier</dt>
              <dd className="m-0">
                Four of the five states in the table below license the company separately and tie
                it to a named, licensed individual who answers for the work. Washington licenses the
                company and its Commercial Applicator together, as one licence. The{' '}
                <a href="/trade/start/">starting a company</a> guides cover the insurance, bond and
                paperwork for each state.
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="differ" className="mb-14">
          <h2 id="differ" className="h2 mb-2">
            How the five indexed states differ
          </h2>
          <p className="mb-5 max-w-[62ch] text-ink2">
            Same trade, five regulators, and not one shared set of category names. Read the last
            column before you plan to open a company in any of them.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[46rem] border border-ink bg-paper text-sm">
              <caption className="sr-only">
                Regulator, licence structure and required company qualifier in Texas, California, Florida, Washington and South Carolina
              </caption>
              <thead>
                <tr className="bg-ink text-stock">
                  <th scope="col" className="mono px-3 py-2 text-left uppercase">State</th>
                  <th scope="col" className="mono px-3 py-2 text-left uppercase">Regulator</th>
                  <th scope="col" className="mono px-3 py-2 text-left uppercase">How it divides the work</th>
                  <th scope="col" className="mono px-3 py-2 text-left uppercase">Who the company must name</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.slug} className="rule-t align-top">
                    <th scope="row" className="px-3 py-3 text-left font-semibold">
                      <a href={`/academy/licensing/${r.slug}/`} className="link">
                        {r.name}
                      </a>
                    </th>
                    <td className="px-3 py-3 leading-relaxed">{r.regulator}</td>
                    <td className="px-3 py-3 leading-relaxed">{r.work}</td>
                    <td className="px-3 py-3 leading-relaxed text-ink2">{r.qualifier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="moving" className="mb-14 max-w-[62rem]">
          <h2 id="moving" className="h2 mb-3">
            What catches people who change states
          </h2>
          <div className="prose-bulletin">
            <p>
              <strong>Reciprocity is narrower than the word suggests.</strong> California offers no
              general structural reciprocity, so the Board&rsquo;s exams apply whatever you hold
              elsewhere. Florida has no broad reciprocity either, and its experience rule wants at least a year
              of it in Florida.
              Washington and South Carolina do issue licences by reciprocity, but only from states
              on their own lists, so confirm with the agency before you move.
            </p>
            <p>
              <strong>The regulator is not always the agriculture department.</strong> South
              Carolina&rsquo;s sits inside Clemson University. California&rsquo;s structural Board
              belongs to the Department of Consumer Affairs, and DPR&rsquo;s Qualified Applicator
              License excludes from its Category A any structural work that needs a Board licence or
              company registration, so a DPR licence does not get you into structural work.
            </p>
            <p>
              <strong>Inspections can be a licence of their own.</strong> In Washington, complete
              wood-destroying organism inspections for real estate transactions run under a Structural Pest
              Inspector licence, not a treatment category.
            </p>
            <p>
              <strong>The same job wears different codes.</strong> Household pest work is PC in
              Texas, GHP in Florida, Branch 2 in California and 7A in South Carolina. Exam prep sold
              by the code name of one state will not map cleanly onto another.
            </p>
          </div>
        </section>

        <h2 className="h2 mb-2">{pending.length ? 'Verified states' : 'All 50 states'}</h2>
        <p className="mb-5 max-w-[62ch] text-ink2">
          Each of these was checked against the state agency and dated. Open one for the licence
          categories, exam structure and renewal rules.
        </p>
        <StateGrid states={PUBLISHED_STATES} hrefFor={(s) => `/academy/licensing/${s.slug}/`} />

        {pending.length ? (
          <>
        <h2 className="h2 mb-2 mt-14">Being verified</h2>
        <p className="mb-5 max-w-[62ch] text-ink2">
          We publish a state only after checking every figure against its own regulator, because a
          wrong licensing number is worse than none. Until yours is up, someone in the{' '}
          {site.discord.name} has probably licensed there.
        </p>
        <ul className="mb-6 flex flex-wrap gap-2">
          {pending.map((s) => (
            <li key={s.code} className="mono rounded-full border border-ruleStrong px-2.5 py-1 text-ink3">
              {s.name}
            </li>
          ))}
        </ul>
          </>
        ) : (
          <p className="mb-6 mt-10 max-w-[62ch] text-ink2">
            All 50 states are in. Rules change, so every page shows the date it was checked. If
            something looks out of date for your state, flag it in the {site.discord.name}.
          </p>
        )}
        <DiscordButton variant="ghost">Ask about your state</DiscordButton>

        <section aria-labelledby="sources" className="mt-12">
          <h2 id="sources" className="h2 mb-3">
            Sources
          </h2>
          <ul className="space-y-1.5 text-sm">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} className="link" target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ink3">
            Opened on 30 November 2026. The state cells in the table come from each state&rsquo;s
            verified record and are sourced on its own licensing and start-a-company pages.
          </p>
        </section>
      </div>
    </>
  );
}
