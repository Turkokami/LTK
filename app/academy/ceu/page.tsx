import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { DiscordButton } from '@/components/community/Discord';
import { STATES } from '@/lib/content/states';
import { EDITOR } from '@/lib/content/editorial';
import { site } from '@/lib/site.config';

export const metadata: Metadata = pageMeta({
  title: 'Pest control CEU requirements by state',
  description:
    'Continuing education requirements for pesticide applicators in every state: hours by licence tier, accepted formats, deadlines and where renewals come up short.',
  path: '/academy/ceu/',
});

/**
 * The comparison below is written for this hub only. The Texas, California, Florida and South
 * Carolina rows were re-read on the agency pages in SOURCES on VERIFIED_ON; the Washington row
 * comes from the WA record in lib/content/states.ts (verified 2026-09-23), because WSDA's credit
 * pages did not render on that date. Keep it that way: never stamp a row with a check it did not get.
 */
const VERIFIED_ON = '2026-11-30';

const COMPARE: { slug: string; name: string; owed: string; when: string }[] = [
  {
    slug: 'texas',
    name: 'Texas',
    owed: 'Certified applicators: 2 general CEUs plus 1 in each category held. Technicians: 8 hours of verifiable training in the general standards, which TDA does not call CEUs.',
    when: 'Every calendar year, 1 January to 31 December. Certified applicators owe nothing in the year the licence is first issued.',
  },
  {
    slug: 'california',
    name: 'California',
    owed: 'Applicators: 12 hours. Field Representatives and Operators: 16, 20 or 24 hours for one, two or three branches, with set minimums inside the total.',
    when: 'Finished by 30 June of the renewal year. A late licence is delinquent and not valid for work, and one unrenewed by 30 September is cancelled.',
  },
  {
    slug: 'florida',
    name: 'Florida',
    owed: 'Certified operators: 2 core hours plus 2 hours in each category on the certificate, or pass the FDACS exam instead.',
    when: 'Every year. Go more than 60 days past expiry without renewing and proving the hours, and only reexamination gets you recertified.',
  },
  {
    slug: 'washington',
    name: 'Washington',
    owed: 'Commercial applicators, operators, inspectors, public operators and consultants: 40 credits per five-year cycle. Private applicators: 20.',
    when: 'The licence renews yearly; the credits run on a separate five-year clock. At most 15 credits count in a calendar year (10 for private), and none carry into the next cycle.',
  },
  {
    slug: 'south-carolina',
    name: 'South Carolina',
    owed: 'Commercial applicators: 10 to 24 CCUs per block, set by the categories held. Category 7A alone is 20, and 12 of those must be 7A-specific.',
    when: 'One statewide block for everyone: 1 January 2024 to 31 December 2028. No more than half of the category-specific or core CCUs may be earned in the final year.',
  },
];

const SOURCES: { label: string; url: string }[] = [
  {
    label: 'EPA: Certification standards for pesticide applicators',
    url: 'https://epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators',
  },
  { label: '40 CFR 171.107: Recertification (Cornell LII)', url: 'https://www.law.cornell.edu/cfr/text/40/171.107' },
  {
    label: 'TDA SPCS: Certified Applicator Licensing',
    url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Licensing/SPCS-Certified-Applicator-Licensing',
  },
  {
    label: 'TDA SPCS: Technician and Apprentice Licensing',
    url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Licensing/SPCS-Technician-and-Apprentice-Licensing',
  },
  { label: 'SPCB: How do I renew my license?', url: 'https://www.pestboard.ca.gov/howdoi/renew.shtml' },
  { label: '16 CCR 1950: SPCB continuing education (Cornell LII)', url: 'https://www.law.cornell.edu/regulations/california/16-CCR-1950' },
  { label: 'Florida Statutes s.482.111: Certification of pest control operators', url: 'https://www.flsenate.gov/Laws/Statutes/2024/482.111' },
  {
    label: 'Clemson DPR: Recertification',
    url: 'https://www.clemson.edu/public/regulatory/pesticide-regulation/licensing/recertification.html',
  },
  {
    label: 'WSDA: Recertification by credit (Washington row, verified 23 September 2026)',
    url: 'https://agr.wa.gov/services/licenses-permits-and-certificates/pesticide-license-and-recertification/recertification/recertification-by-credit',
  },
];

/** Layer-2 index. Also the internal-linking hub that gives all 50 state pages a parent. */
export default function CeuIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy/' },
    { name: 'CEU requirements', href: '/academy/ceu/' },
  ];
  const graph = buildGraph({ path: '/academy/ceu/', pageType: 'CollectionPage', crumbs });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">Academy · CEU requirements</p>
        <h1 className="display mb-6 max-w-[16ch]">CEU requirements, state by state</h1>

        <div className="mb-10 max-w-[52rem]">
          <QuickAnswer
            question="How do pest control CEU requirements work?"
            answer={
              <>
                Each state writes its own continuing education rules, and most split them by licence
                tier and category instead of one pooled total. You earn hours from courses your own
                agency has approved, inside that state&rsquo;s period, and keep the certificates for
                renewal. Some states want hours every year; others run a multi-year credit clock
                under an annual licence.
              </>
            }
            fact="EPA’s certification rule sets a maximum recertification interval of 5 years for commercial and private applicators, and a state may set a shorter one (40 CFR 171.107)."
            verifiedOn={VERIFIED_ON}
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <p className="prose-bulletin mb-10">
          Continuing education is written per state and usually per licence category, not as a
          single national total. We publish each state separately, source every figure to the
          issuing agency, and date it. States still in verification are marked.
        </p>

        <section aria-labelledby="five-clocks" className="mb-14">
          <h2 id="five-clocks" className="h2 mb-2">
            Five states, five different clocks
          </h2>
          <p className="mb-5 max-w-[62ch] text-ink2">
            The five states we built first show how far apart the rules sit. Same trade, different
            units and deadlines, and in two of them a credit clock that has nothing to do with the
            date printed on your licence.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] border border-ink bg-paper text-sm">
              <caption className="sr-only">
                Continuing education owed and deadlines in Texas, California, Florida, Washington and South Carolina
              </caption>
              <thead>
                <tr className="bg-ink text-stock">
                  <th scope="col" className="mono px-3 py-2 text-left uppercase">State</th>
                  <th scope="col" className="mono px-3 py-2 text-left uppercase">Who owes what</th>
                  <th scope="col" className="mono px-3 py-2 text-left uppercase">When it is due</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.slug} className="rule-t align-top">
                    <th scope="row" className="px-3 py-3 text-left font-semibold">
                      <a href={`/academy/ceu/${r.slug}/`} className="link">
                        {r.name}
                      </a>
                    </th>
                    <td className="px-3 py-3 leading-relaxed">{r.owed}</td>
                    <td className="px-3 py-3 leading-relaxed text-ink2">{r.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="short" className="mb-14">
          <h2 id="short" className="h2 mb-4">
            Where renewals come up short
          </h2>
          <dl className="prose-bulletin space-y-5">
            <div>
              <dt className="font-sans font-semibold text-ink">The right total, the wrong hours</dt>
              <dd className="m-0">
                A California Field Representative or Operator needs 8 hours on the Structural Pest
                Control Act and its rules, at least 4 technical hours in each branch held, and 2 IPM
                hours for Branch 2 or 3. A South Carolina 7A holder needs 12 of 20 CCUs in 7A itself.
                A stack of general hours meets neither requirement, however tall it gets.
              </dd>
            </div>
            <div>
              <dt className="font-sans font-semibold text-ink">Leaving it to the last year</dt>
              <dd className="m-0">
                Washington counts no more than 15 credits in a calendar year, so 40 credits takes at
                least three years of courses. South Carolina lets you earn no more than half of each
                requirement in the final year of the block. Start late in either state and the
                numbers stop adding up.
              </dd>
            </div>
            <div>
              <dt className="font-sans font-semibold text-ink">A format your tier can&rsquo;t use</dt>
              <dd className="m-0">
                Texas certified applicators may count self-study or internet courses only every other
                year, and Texas technicians may count at most 2 of their 8 hours as on-the-job
                training. For restricted-use recertification, the federal rule also requires any
                online course to include a way to verify that you completed it (40 CFR 171.107).
              </dd>
            </div>
            <div>
              <dt className="font-sans font-semibold text-ink">A course your agency never approved</dt>
              <dd className="m-0">
                Approval runs agency by agency. The Board in California, FDACS in Florida, DPR in
                South Carolina, WSDA in Washington and TDA&rsquo;s Structural Pest Control Service each
                keep their own list of approved courses or providers, so check the course there
                before you pay for it. In Washington the course sponsor reports your credits, not
                you, which makes the agency&rsquo;s record the one that counts.
              </dd>
            </div>
            <div>
              <dt className="font-sans font-semibold text-ink">Treating the licence date as the credit date</dt>
              <dd className="m-0">
                Washington and South Carolina both renew the licence every year while the credits
                run on a five-year clock. Paying the annual renewal on time does nothing for the
                credit count underneath it.
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="pages" className="mb-6">
          <h2 id="pages" className="h2 mb-3">
            Pick your state
          </h2>
          <p className="mb-5 max-w-[62ch] text-ink2">
            Each state page carries a table of what every licence tier or category owes, in the
            agency&rsquo;s own terms, plus the deadline, the formats it accepts, a link to the
            agency and the source documents with the date we checked them. Texas, Washington,
            Florida, California and South Carolina were built by hand from agency pages; the other
            45 come from agency research dated October 2026. If a rule has changed, use the
            &ldquo;Tell us what changed&rdquo; link at the foot of the state page.
          </p>
        </section>

        <ul className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-4">
          {STATES.map((s) => (
            <li key={s.code}>
              <a
                href={`/academy/ceu/${s.slug}/`}
                className="flex items-baseline justify-between bg-paper px-3 py-3 hover:bg-fieldTint"
              >
                <span className="text-sm">{s.name}</span>
                <span className="mono text-ink3">
                  {s.verified ? s.code : `W${s.wave}`}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mono mt-4 text-ink3">
          W1 / W2 / W3 marks the verification wave for states not yet published.
        </p>

        <div className="card mt-12 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[52ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Not sure which tier you renew under?</span>{' '}
            Ask in the {site.discord.name}, and bring your state and the licence you hold.
          </p>
          <DiscordButton variant="ghost">Ask about your renewal</DiscordButton>
        </div>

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
            Opened and checked on 30 November 2026, except the Washington row, which comes from our
            Washington record verified on 23 September 2026.
          </p>
        </section>
      </div>
    </>
  );
}
