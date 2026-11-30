import type { Metadata } from 'next';
import { PhotoStrip } from '@/components/ui/PhotoStrip';
import { PayHighlight } from '@/components/ui/PayHighlight';
import { DiscordButton } from '@/components/community/Discord';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { getHub } from '@/lib/content/hubs';
import { HubSpokes } from '@/components/site/HubSpokes';
import { NATIONAL_BASELINE, PEST_CONTROL_WORKERS as P } from '@/lib/content/salary';
import { OWNER_TOPICS } from '@/lib/content/owner-topics';
import { START_COMPANY } from '@/lib/content/start-company';
import { STATES } from '@/lib/content/states';
import { DISCIPLINES } from '@/lib/content/disciplines';
import { site } from '@/lib/site.config';

const HUB = getHub('trade');

export const metadata: Metadata = pageMeta({
  title: 'Jobs, pay and ownership',
  description:
    'Pest control job leads by state, federal pay data for the trade, state rules for starting a company, and sourced guides for owners running one day to day.',
  path: HUB.path,
});

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export default function Page() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: HUB.eyebrow, href: HUB.path },
  ];
  const graph = buildGraph({ path: HUB.path, pageType: 'CollectionPage', crumbs });
  const startStates = STATES.filter((s) => START_COMPANY.some((r) => r.code === s.code));
  const business = site.discord.channels.find((c) => c.name === 'Business & sales');

  const routes = [
    {
      when: 'Looking for the next job',
      href: '/trade/jobs/',
      link: 'Jobs by state',
      body: `Job leads members have posted in the ${site.discord.name}, plus a page for every state. A posting on the board has to show a pay range. Discord leads are shared as posted, so confirm a role is still open with whoever posted it before you apply.`,
    },
    {
      when: 'Checking what you are paid',
      href: '/trade/pay-and-pricing/',
      link: 'Pay and pricing talk',
      body: 'What members have said about technician pay and what they charge for jobs, each figure dated and kept apart from the government numbers. One member’s figure is one shop in one market, not a going rate.',
    },
    {
      when: 'Going out on your own',
      href: '/trade/start/',
      link: 'Starting a company, by state',
      body: `Every state licenses the company separately from the technician. The state pages cover the business licence, the qualified applicator who has to be on the paperwork, insurance minimums and fees, each sourced to the agency. Written up so far: ${startStates.map((s) => s.name).join(', ')}.`,
    },
    {
      when: 'Already running the shop',
      href: '/trade/owners/',
      link: 'Running a company',
      body: `${OWNER_TOPICS.length} sourced guides for owners and managers, from hiring the first technician and hauling pesticides legally to selling the company. Each one cites the rule it summarises and gives a checklist.`,
    },
    {
      when: 'Deciding where to take your career',
      href: '/fields/',
      link: 'Field guides',
      body: `${DISCIPLINES.length} field guides cover what each kind of pest work involves, who licenses it and where it leads, including management and ownership.`,
    },
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell pb-16">
        <p className="eyebrow mb-3">{HUB.eyebrow}</p>
        <h1 className="display mb-5 max-w-[18ch]">{HUB.title}</h1>
        <p className="lede mb-10">{HUB.blurb}</p>

        <PhotoStrip
          eyebrow="Why it’s a great career"
          title="What we tell students at career day"
          srcs={['/gallery/careerday-cool-jobs.webp', '/gallery/careerday-pays.webp', '/gallery/careerday-what-is.webp', '/gallery/route-ready.webp']}
          className="mb-12"
        />

        <section aria-labelledby="trade-routes" className="mb-14">
          <h2 id="trade-routes" className="h2 mb-2">
            Pick the page that fits where you are
          </h2>
          <p className="mb-6 max-w-[62ch] text-ink2">
            Trade covers the money side of the work, from your next job to running your own
            company. Start from your situation.
          </p>
          <ul className="grid gap-4 md:grid-cols-2">
            {routes.map((r) => (
              <li key={r.href} className="card flex h-full flex-col p-5">
                <p className="eyebrow mb-1">{r.when}</p>
                <h3 className="h3 mb-2">
                  <a href={r.href} className="hover:text-blood">
                    {r.link}
                  </a>
                </h3>
                <p className="text-sm leading-relaxed text-ink2">{r.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="trade-pay" className="mb-14">
          <h2 id="trade-pay" className="h2 mb-3">
            What the trade pays, by the federal numbers
          </h2>
          <div className="prose-bulletin mb-6">
            <p>
              The Bureau of Labor Statistics counts most of the trade as pest control workers,
              occupation code {P.socCode}. Two of its numbers belong together. Projected job growth
              for {P.projectionWindow.replace('–', ' to ')} is {P.projectedGrowthPercent}%, against{' '}
              {P.allOccupationGrowthPercent}% for all occupations, and the median pay of{' '}
              {usd(P.medianAnnualUsd)} a year sits below the all-occupation median of{' '}
              {usd(P.allOccupationMedianUsd)}. The industry tends to quote the first and skip the
              second.
            </p>
            <p>
              The figures leave out self-employed workers, so owner-operators are not in them at all,
              and they exclude overtime premium pay. Commissions and production bonuses are included.
              Read the{' '}
              <a href={NATIONAL_BASELINE.sources.pay.url} target="_blank" rel="noopener noreferrer">
                BLS pay figures for pest control workers
              </a>{' '}
              with that in mind.
            </p>
          </div>
          <PayHighlight fieldName="pest control" industry />
        </section>

        <section aria-labelledby="trade-survey" className="mb-14 max-w-[52rem]">
          <h2 id="trade-survey" className="h2 mb-3">
            Why there is no LTK pay table yet
          </h2>
          <div className="prose-bulletin">
            <p>
              Pay by role and region from a member survey is the plan, starting with technicians.
              The survey has not run, and until it has, nothing gets published under that heading. A
              table built from one company&rsquo;s rates, or from a guess, would read like market
              data and get repeated as if it were.
            </p>
            <p>
              When the survey does run, any region with fewer than five responses stays blank rather
              than estimated. Until then, the federal figures above and the dated member reports on
              the pay and pricing page are what you will find here.
            </p>
          </div>
        </section>

        <div className="card mb-14 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[52ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Compare real numbers with people in the trade.</span>{' '}
            {business ? `${business.name} in the ${site.discord.name}: ${business.blurb}` : null}
          </p>
          <DiscordButton>Talk shop in the Discord</DiscordButton>
        </div>

        <HubSpokes hub={HUB} />
      </div>
    </>
  );
}
