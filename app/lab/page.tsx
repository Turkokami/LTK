import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { getHub } from '@/lib/content/hubs';
import { HubSpokes } from '@/components/site/HubSpokes';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { DiscordButton } from '@/components/community/Discord';
import { COMPARISONS, TECHNOLOGY } from '@/lib/content/lab';
import { SOFTWARE_GUIDES } from '@/lib/content/software';
import { CREW_PICKS } from '@/lib/content/community';
import { EDITOR } from '@/lib/content/editorial';
import { site } from '@/lib/site.config';

/**
 * /lab/ — the Lab hub. Answer-first (CLAUDE.md 2.3) with the same QuickAnswer pattern as the
 * other hub indexes (/fields/, /academy/exam-prep/): the editorial placeholder as reviewer
 * (R-06) and an "Updated" stamp, because this page describes how the Lab works rather than
 * asserting a verified regulatory fact.
 *
 * The H1, lede and meta description are page-specific on purpose. The shared hub blurb in
 * hubs.ts promises reviews, comparisons and field trials; none has been published, and this
 * page says so rather than implying otherwise. Every count below is read from the data, so it
 * cannot drift from what the Lab actually holds.
 */

const UPDATED_ON = '2026-11-30';

const HUB = getHub('lab');
const SOURCE_COUNT = TECHNOLOGY.reduce((n, t) => n + t.sources.length, 0);
const PEST_SPECIFIC = SOFTWARE_GUIDES.filter((g) => g.pestSpecific).length;
const NO_COMPARISONS = COMPARISONS.length === 0;

export const metadata: Metadata = pageMeta({
  title: 'Pest control equipment, software and technology',
  description: `Sourced explainers on pest control technology, researched guides to business software, and the gear ${site.discord.name} members run. Reviews follow testing.`,
  path: HUB.path,
});

export default function Page() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: HUB.eyebrow, href: HUB.path },
  ];
  const graph = buildGraph({ path: HUB.path, pageType: 'CollectionPage', crumbs });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell pb-16">
        <p className="eyebrow mb-3">{HUB.eyebrow}</p>
        <h1 className="display mb-6 max-w-[18ch]">Equipment, software and technology</h1>

        <div className="mb-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <QuickAnswer
            question={`How does the ${site.shortName} Lab review pest control equipment and software?`}
            answer={
              <>
                The {site.shortName} Lab publishes only what it can back up. Technology explainers
                are written from published research, agency pages and patent filings; software
                guides from vendor pages; crew picks are dated member reports from the{' '}
                {site.discord.name}. Hands-on reviews and comparisons publish only after a named
                reviewer tests products against criteria set before testing
                {NO_COMPARISONS ? ', and none is published yet.' : '.'}
              </>
            }
            fact={`${TECHNOLOGY.length} technology explainers citing ${SOURCE_COUNT} sources, and ${SOFTWARE_GUIDES.length} software guides.`}
            verifiedOn={UPDATED_ON}
            stampLabel="Updated"
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />

          <div className="card p-6">
            <p className="h3 mb-2">Bought something that let you down?</p>
            <p className="mb-5 text-sm leading-relaxed text-ink2">
              Or found a cheap fix that saves you an hour a day? The crew in the{' '}
              {site.discord.name} compares notes on sprayers, stations, apps and boots. Tell them,
              and tell us which product you want the Lab to cover first.
            </p>
            <DiscordButton variant="ghost">Tell the crew</DiscordButton>
          </div>
        </div>

        <a href="/lab/crew-picks/" className="discord-band group mb-12 block">
          <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow mb-2">From the Discord</p>
              <p className="h2 mb-2 group-hover:text-blood">Crew picks: the gear members run</p>
              <p className="max-w-[60ch] text-ink2">
                Sprayers ranked by people who have burned through six of them, foggers, exclusion
                hardware, traps and boots. Dated, straight from #the-arsenal.
              </p>
            </div>
            <span className="btn btn--lg">See the picks</span>
          </div>
        </a>

        <section aria-labelledby="lab-now" className="mb-12">
          <h2 id="lab-now" className="h2 mb-6">
            What&rsquo;s in the Lab now
          </h2>

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="h3 mb-2">
                <a href="/lab/technology/" className="hover:text-blood">
                  Technology explainers
                </a>
              </h3>
              <p className="mb-4 text-ink2">
                {TECHNOLOGY.length} explainers on the tools and methods sold to this trade. Each one
                covers what the thing is, where it genuinely fits and where it doesn&rsquo;t. That
                last part is why they exist: a sales rep will tell you the first two, and nobody
                is paid to tell you the third. Sources are linked on every page, mostly
                peer-reviewed studies, EPA and CDC pages, university extension and patent filings.
              </p>
              <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {TECHNOLOGY.map((t) => (
                  <li key={t.slug}>
                    <a href={`/lab/technology/${t.slug}/`} className="link">
                      {t.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="h3 mb-2">
                <a href="/lab/software/" className="hover:text-blood">
                  Software guides
                </a>
              </h3>
              <p className="mb-4 text-ink2">
                {SOFTWARE_GUIDES.length} guides to the business software companies run on,{' '}
                {PEST_SPECIFIC} of them built specifically for pest control and the rest general
                field-service tools. Each covers who the platform is built for, its pest-specific
                features, the pricing the vendor publishes and what to ask in a demo. They are
                researched from vendor pages, not tested hands-on, so there are no scores and no
                winner.
              </p>
              <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {SOFTWARE_GUIDES.map((g) => (
                  <li key={g.slug}>
                    <a href={`/lab/software/${g.slug}/`} className="link">
                      {g.name}
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="h3 mb-2 mt-8">
                <a href="/lab/crew-picks/" className="hover:text-blood">
                  Crew picks
                </a>
              </h3>
              <p className="text-ink2">
                Member reports from the {site.discord.name} in {CREW_PICKS.length} categories, from
                backpack sprayers to PPE. Each pick is paraphrased and dated with the month it was
                said, with no member names attached. The thumbs on that page are community votes,
                one per device, not verified ratings.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="lab-not-yet" className="mb-12 max-w-[68ch]">
          <h2 id="lab-not-yet" className="h2 mb-3">
            What the Lab hasn&rsquo;t published yet
          </h2>
          <p className="mb-3 text-ink2">
            {NO_COMPARISONS
              ? 'Hands-on product reviews, head-to-head comparisons and member-run field trials are planned, and none is live yet.'
              : 'Hands-on product reviews and member-run field trials are planned, and neither is live yet.'}{' '}
            A review here means a named reviewer has used the product against criteria that were written and
            published before testing started, so nobody can tune the scoring to flatter a
            favourite.
          </p>
          <p className="text-ink2">
            Until that testing has happened, those sections stay empty. A score built from a spec
            sheet would look like a review and tell you nothing a brochure doesn&rsquo;t. The full
            method, including how editorial scores and member ratings are kept apart, is on{' '}
            <a href="/about/review-methodology/" className="link">
              how we test and review
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="lab-sponsors" className="mb-12 max-w-[68ch]">
          <h2 id="lab-sponsors" className="h2 mb-3">
            Sponsors and the Lab
          </h2>
          <p className="text-ink2">
            This site is funded by sponsorship, and the line is written down. No sponsor can buy a
            review score, a placement, an early look at a review or its removal. None can buy a
            product into a comparison, set its order or write its criteria. Sponsored content never
            runs inside reviews or comparisons, and a competitor&rsquo;s product still gets covered
            on the same terms. Read the{' '}
            <a href="/about/sponsorship-policy/" className="link">
              sponsorship policy
            </a>
            .
          </p>
        </section>

        <HubSpokes hub={HUB} />
      </div>
    </>
  );
}
