import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { DiscordButton } from '@/components/community/Discord';
import { COMPARISONS, TECHNOLOGY } from '@/lib/content/lab';
import { SOFTWARE_GUIDES } from '@/lib/content/software';
import { CREW_PICKS } from '@/lib/content/community';
import { EDITOR } from '@/lib/content/editorial';
import { site } from '@/lib/site.config';

/**
 * /lab/compare/ — the comparisons index.
 *
 * COMPARISONS is empty until real testing has happened (lib/content/lab.ts, REGISTRY R-06 and
 * BUILD-PLAN Phase 4). An empty index is a thin page with nothing to rank for, so while the list
 * is empty the page is noindex (follow stays on, so its links still count) and says plainly
 * that nothing is published, pointing at the Lab sections that are live. It comes back into
 * the index the day the first comparison lands. Same pattern as app/trade/jobs/[state]/page.tsx.
 *
 * No copy here describes a comparison that doesn't exist.
 */

const EMPTY = COMPARISONS.length === 0;
/** Date the empty-state copy below was last checked against the data. */
const UPDATED_ON = '2026-11-30';

export const metadata: Metadata = pageMeta({
  title: 'Head-to-head comparisons',
  description: EMPTY
    ? 'No head-to-head comparisons are published yet. Each one will need a named reviewer to test every product against criteria published before testing starts.'
    : 'Products and software compared on identical criteria, published before testing began. No sponsored placements, no paid inclusion, no vendor preview.',
  path: '/lab/compare/',
  noindex: EMPTY,
});

export default function CompareIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Lab', href: '/lab/' },
    { name: 'Comparisons', href: '/lab/compare/' },
  ];
  const graph = buildGraph({ path: '/lab/compare/', pageType: 'CollectionPage', crumbs });

  const live = [
    {
      href: '/lab/technology/',
      name: 'Technology explainers',
      what: `${TECHNOLOGY.length} sourced explainers on the tools and methods sold to the trade, each with a list of where the technology does not fit.`,
    },
    {
      href: '/lab/software/',
      name: 'Software guides',
      what: `${SOFTWARE_GUIDES.length} guides to the business software companies run on, researched from vendor pages. No scores and no winner.`,
    },
    {
      href: '/lab/crew-picks/',
      name: 'Crew picks',
      what: `Gear members run, in ${CREW_PICKS.length} categories, paraphrased and dated from the ${site.discord.name}.`,
    },
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">Lab · Comparisons</p>
        <h1 className="display mb-6 max-w-[16ch]">Head-to-head comparisons</h1>

        {EMPTY ? (
          <>
            <div className="mb-10 max-w-[52rem]">
              <QuickAnswer
                question={`Has the ${site.shortName} Lab published any product comparisons?`}
                answer={`Not yet. The ${site.shortName} Lab publishes a head-to-head comparison only after a named reviewer has tested every product in the set against identical criteria, written and published before testing starts. That testing has not happened, so the comparisons section stays empty rather than filling up with spec-sheet scores. The Lab’s explainers, software guides and crew picks are live.`}
                fact={`0 comparisons published. Live now: ${TECHNOLOGY.length} technology explainers and ${SOFTWARE_GUIDES.length} software guides.`}
                verifiedOn={UPDATED_ON}
                stampLabel="Updated"
                reviewer={{ name: EDITOR.name, href: EDITOR.path }}
              />
            </div>

            <h2 className="h2 mb-4">What&rsquo;s in the Lab now</h2>
            <ul className="mb-10 grid gap-px bg-rule md:grid-cols-3">
              {live.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="group block h-full bg-paper p-5 hover:bg-stock2">
                    <p className="h3 mb-2 group-hover:text-field">{l.name}</p>
                    <p className="text-sm text-ink2">{l.what}</p>
                  </a>
                </li>
              ))}
            </ul>

            <div className="max-w-[68ch]">
              <p className="mb-6 text-ink2">
                The rules a comparison will be held to are already public in{' '}
                <a href="/about/review-methodology/" className="link">
                  how we test and review
                </a>
                , and no sponsor can buy a product into one or write its criteria, under the{' '}
                <a href="/about/sponsorship-policy/" className="link">
                  sponsorship policy
                </a>
                . Which comparison would actually help you on the route? Tell the crew.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="/about/review-methodology/" className="btn">
                  Read the methodology
                </a>
                <DiscordButton variant="ghost">Suggest a comparison</DiscordButton>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="prose-bulletin mb-10">
              Every product in a set is assessed against the same criteria, written and published before testing
              starts. Where a criterion cannot be assessed for a product, the cell says so. It is never scored zero and
              never dropped.
            </p>
            <ul className="grid gap-px bg-rule md:grid-cols-2">
              {COMPARISONS.map((c) => (
                <li key={c.slug}>
                  <a href={`/lab/compare/${c.slug}/`} className="group block h-full bg-paper p-5 hover:bg-stock2">
                    <p className="eyebrow mb-2">{c.category}</p>
                    <h2 className="h3 group-hover:text-field">{c.shortTitle}</h2>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/about/review-methodology/" className="btn">
                Read the methodology
              </a>
              <DiscordButton variant="ghost">Talk it over on Discord</DiscordButton>
            </div>
          </>
        )}
      </div>
    </>
  );
}
