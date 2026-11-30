import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { DiscordButton } from '@/components/community/Discord';
import { site } from '@/lib/site.config';
import { NATIONAL_BASELINE, PEST_CONTROL_WORKERS as P } from '@/lib/content/salary';
import { formatVerified } from '@/lib/utils';

export const metadata: Metadata = pageMeta({
  title: 'Investors',
  description: `${site.shortName}'s thesis: a licence-gated, fragmented trade that is consolidating, with no independent place for its people to gather. The argument, without estimates.`,
  path: '/investors/',
});

/**
 * Funnel 3 of 3: capital. Indexation policy differs from the rest of the site — the thesis is
 * public because it builds inbound interest and category credibility; the numbers are gated
 * because they preserve leverage and keep competitors out. /investors/data-room/ is noindex.
 *
 * SEQUENCING: do not open capital conversations before sponsor revenue is documented.
 * In a trade this small and this well-networked, a premature raise conversation circulates.
 *
 * FACTS ON THIS PAGE, and where each comes from. Add nothing that is not on this list:
 *   - Thesis argument, the three structural features, "what we are not building", the open
 *     community with no licence verification: app/investors/thesis/page.tsx.
 *   - Mission: site.mission, quoted whole. Founder name, role and bio: site.founder.
 *   - Founded date and origin: site.founded, site.community.origin.
 *   - Workforce figures: lib/content/salary.ts NATIONAL_BASELINE (BLS, linked in visible text).
 *   - What runs today: /community/events/, lib/content/wire.ts (primary source per item),
 *     docs/CONTENT-RESEARCH.md (all 50 states verified 2026-10-01).
 *   - Revenue from sponsorship, member data not for sale, aggregate-only sponsor data:
 *     /about/sponsorship-policy/. Not an accredited body: /about/.
 * NO traction, member counts, sponsor counts, financials, valuation, round or projections.
 * Those wait for verified numbers (REGISTRY R-17) and the data room (BUILD-PLAN, not built).
 *
 * CONVERSION CONTRACT: primary action "Request the data room" -> /about/contact/; snippet
 * shape paragraph (the lede); citability: quantified sourced fact (BLS) + stated position.
 */
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export default function InvestorsPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Investors', href: '/investors/' },
  ];
  const graph = buildGraph({ path: '/investors/', crumbs });
  const n = (x: number) => x.toLocaleString('en-US');
  const S = NATIONAL_BASELINE.sources;

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell datasheet pb-16">
        <article>
          <p className="eyebrow mb-3">Investors</p>
          <h1 className="display mb-6 max-w-[16ch]">A licensed workforce nobody has ever mapped.</h1>

          <p className="lede mb-10">
            The thesis behind {site.shortName}: pest control is a licence-gated trade that is
            fragmenting and consolidating at the same time, and it has no independent place where
            the people doing the work gather. A trusted community of working professionals owns
            the audience every vendor in the category needs to reach. This page sets out that
            argument. It publishes no projections and no estimates.
          </p>

          <h2 className="h2 mb-3">In the owner&rsquo;s words</h2>
          <blockquote className="prose-bulletin border-l-2 border-ruleStrong pl-5">
            {site.mission.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </blockquote>
          <p className="mono mt-2 text-ink3">
            {site.founder.name}, {lowerFirst(site.founder.role)}
          </p>

          <div className="prose-bulletin">
            <h2 className="h2 mb-3 mt-10">The workforce, by the official count</h2>
            <p>
              By the Bureau of Labor Statistics&rsquo; count, pest control workers held{' '}
              {n(P.employment)} jobs in {P.employmentYear}. BLS projects{' '}
              {P.projectedGrowthPercent}% growth over {P.projectionWindow}, against{' '}
              {P.allOccupationGrowthPercent}% for all occupations, and about{' '}
              {n(P.annualOpenings)} openings a year on average. Source: the{' '}
              <a href={S.outlook.url} target="_blank" rel="noopener noreferrer">
                BLS Occupational Outlook Handbook entry for pest control workers
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              , checked {formatVerified(NATIONAL_BASELINE.verifiedOn)}.
            </p>
            <p>
              A headcount isn&rsquo;t a map. The official numbers say how many people do this
              work. They say nothing about what those people know, which tools they trust, or where
              they go when they need an answer between jobs. That gap is what this business is
              built around.
            </p>

            <h2 className="h2 mb-3 mt-10">Why a community here is defensible</h2>
            <p>
              <strong>The audience is licence-gated.</strong> Applicators are licensed by their
              state and carry continuing-education obligations, a recurring, calendar-driven reason
              to come back that a hobby community doesn&rsquo;t have. That could one day support an
              optional licence check for members. It is a future plan: today {site.shortName} is an
              open community with no licence verification.
            </p>
            <p>
              <strong>The industry is consolidating and fragmenting at once.</strong> Roll-ups
              absorb independent companies while new operators keep starting up. Both need people,
              technology decisions and regulatory clarity, and neither has a neutral place to get
              them.
            </p>
            <p>
              <strong>Vendor spend has nowhere good to go.</strong> Manufacturers and software
              companies need to reach technicians and owners. Today that money goes to trade shows
              and to publications those same vendors fund, which is why the audience discounts it.
            </p>
            <p>
              <a href="/investors/thesis/">The thesis in full</a> makes each of these arguments at
              length.
            </p>

            <h2 className="h2 mb-3 mt-10">What exists today</h2>
            <p>
              {site.shortName} was founded on {formatVerified(site.founded)}. {site.community.origin}{' '}
              It is owned and run by{' '}
              <a href="/about/team/marcus-scruggs/">{site.founder.name}</a>:{' '}
              {lowerFirst(site.founder.bio)}
            </p>
            <p>
              Around the Discord sit the Licensed to Kill Podcast, game nights and a championship,
              in-person meetups and trade show appearances, and this site. The site carries
              licensing and CEU pages for every state, a regulatory <a href="/wire/">Wire</a> with
              a primary source behind every item, and <a href="/academy/ace/">ACE exam prep</a>.
              Revenue comes from sponsorship, and the{' '}
              <a href="/about/sponsorship-policy/">sponsorship policy</a> publishes what a sponsor
              can buy and what no amount of money buys.
            </p>

            <h2 className="h2 mb-3 mt-10">What we are not building</h2>
            <p>
              Not a trade publication funded by the companies it covers. Not an association with a
              gatekeeping model. Not a lead-generation business that sells its members to the
              people selling to them. Each of those is a faster route to revenue, and each destroys
              the asset it earns from. Member data isn&rsquo;t for sale at any sponsorship tier;
              sponsors see aggregate numbers only. And {site.shortName} isn&rsquo;t an accredited
              body, a certifying organisation or a trade association.
            </p>
          </div>

          <div className="rule-t mt-12 flex flex-wrap gap-3 pt-6">
            <a href="/about/contact/" className="btn">
              Request the data room
            </a>
            <DiscordButton variant="ghost">See the community for yourself</DiscordButton>
          </div>
        </article>

        <aside className="space-y-6 pt-10">
          <LabelBlock
            title="Numbers on this page"
            signal="warning"
            specs={[
              { label: 'Projections', value: 'Not published' },
              { label: 'Financials', value: 'Not published' },
              { label: 'Traction', value: 'Not published here' },
              { label: 'Industry figures', value: 'BLS, linked in the text' },
            ]}
          >
            An investor who finds one invented figure is right to discount every other one. So this
            page carries the argument and a sourced industry baseline, and nothing estimated.
          </LabelBlock>
          <p className="mono text-ink3">
            Related:{' '}
            <a className="text-field underline underline-offset-2" href="/investors/thesis/">
              the thesis in full
            </a>
          </p>
        </aside>
      </div>
    </>
  );
}
