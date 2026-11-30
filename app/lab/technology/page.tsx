import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { DiscordButton } from '@/components/community/Discord';
import { TECHNOLOGY } from '@/lib/content/lab';
import { SOURCE_KIND_LABEL, groupedTechnology, pendingBacklog, sourceCounts } from '@/lib/content/lab-hub-technology';
import { EDITOR } from '@/lib/content/editorial';
import { formatVerified } from '@/lib/utils';
import { site } from '@/lib/site.config';

/**
 * Technology explainer hub.
 *
 * WHY THIS EXISTS: /lab/compare/ had a hub and /lab/technology/ did not, so every explainer was
 * an orphan — reachable only by knowing its URL. A section with no index is a section search
 * engines and humans both fail to discover.
 *
 * SNIPPET SHAPE: list. The question behind this page is "what are all these things", which
 * resolves as an enumeration, not prose.
 *
 * Answer-first like the /lab/ hub: QuickAnswer stamped "Updated" (it describes the section
 * rather than asserting a regulatory fact) and signed by the editorial placeholder (R-06).
 * Every count is read from lib/content/lab.ts; grouping, source counting and backlog aliases
 * live in lib/content/lab-hub-technology.ts.
 *
 * The backlog is published openly rather than hidden. Naming what has not been written yet is
 * how a reader calibrates how much of the Lab exists — and it is an invitation for a member to
 * say "I have run that for two years, let me tell you what the brochure leaves out."
 */

/** Date this hub's copy and the EPA figure below were last checked. */
const UPDATED_ON = '2026-11-30';
/** Opened 2026-11-30. EPA's page shows "Last updated on February 26, 2026". */
const EPA_SF_CLEARANCE = 'https://www.epa.gov/ingredients-used-pesticide-products/sulfuryl-fluoride-clearance-devices';

export const metadata: Metadata = pageMeta({
  title: 'Pest control technology explainers',
  description:
    'What each technology actually is, where it genuinely fits, and where it does not. Written against published research and patent filings, not vendor marketing.',
  path: '/lab/technology/',
});

export default function TechnologyIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Lab', href: '/lab/' },
    { name: 'Technology', href: '/lab/technology/' },
  ];
  const graph = buildGraph({ path: '/lab/technology/', pageType: 'CollectionPage', crumbs });

  const pending = pendingBacklog();
  const groups = groupedTechnology();
  const sources = sourceCounts();
  const sourceTotal = TECHNOLOGY.reduce((n, t) => n + t.sources.length, 0);
  const limitTotal = TECHNOLOGY.reduce((n, t) => n + t.doesNotFit.length, 0);
  const agency = sources.find((s) => s.kind === 'agency')?.count ?? 0;
  const checked = TECHNOLOGY.map((t) => t.verifiedOn).sort();
  const first = TECHNOLOGY[0];
  const last = TECHNOLOGY[TECHNOLOGY.length - 1];
  const fumigant = TECHNOLOGY.find((t) => t.slug === 'fumigant-monitoring');

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">Lab · Technology</p>
        <h1 className="display mb-6 max-w-[18ch]">Technology explainers</h1>

        {TECHNOLOGY.length === 0 || !first || !last ? (
          <LabelBlock title="Nothing published yet" signal="warning">
            No explainers have been published. This section publishes against sources, and an
            empty section is more honest than a fast one.
          </LabelBlock>
        ) : (
          <>
            <div className="mb-12 max-w-[52rem]">
              <QuickAnswer
                question={`What do the ${site.shortName} Lab technology explainers cover?`}
                answer={`The ${site.shortName} Lab has ${TECHNOLOGY.length} explainers on tools and methods sold to pest management companies, from ${first.name.toLowerCase()} to ${last.name.toLowerCase()}. Each answers three questions: what the technology is, where it genuinely fits, and where it does not. The limits are written from linked research papers, agency pages, extension publications and patent filings, not vendor marketing.`}
                fact={`${TECHNOLOGY.length} explainers document ${limitTotal} limitations and link ${sourceTotal} sources, ${agency} of them federal or state agency pages, regulations or statutes.`}
                verifiedOn={UPDATED_ON}
                stampLabel="Updated"
                reviewer={{ name: EDITOR.name, href: EDITOR.path }}
              />
            </div>

            <section aria-labelledby="tech-built" className="mb-12 max-w-[68ch]">
              <h2 id="tech-built" className="h2 mb-4">
                How every explainer is built
              </h2>
              <p className="mb-3 text-ink2">
                Each page opens with a short definition, then two lists: where the technology fits and where it does
                not. The second list is the reason these exist. A manufacturer will describe the first two accurately
                enough. Nobody has a commercial reason to write the third, so the rule here is that it must be as
                specific as the first, and sourced.
              </p>
              <p className="text-ink2">
                Every explainer links its sources at the foot of the page and shows the date they were last checked
                at the top. Across the section those dates run from {formatVerified(checked[0]!)} to{' '}
                {formatVerified(checked[checked.length - 1]!)}. No explainer is sponsored and no vendor sees one before
                it publishes. They are also not reviews. Nobody tested a product to write them; hands-on testing is
                kept for reviews and comparisons, under the{' '}
                <a href="/about/review-methodology/" className="link">
                  review methodology
                </a>
                .
              </p>
            </section>

            <section aria-labelledby="tech-list" className="mb-12">
              <h2 id="tech-list" className="h2 mb-6">
                The explainers, by the job they do
              </h2>
              <div className="grid gap-10 lg:grid-cols-2">
                {groups.map(({ group, topics }) => (
                  <div key={group?.id ?? 'other'}>
                    <h3 className="h3 mb-2">{group?.heading ?? 'Other explainers'}</h3>
                    {group ? <p className="mb-4 text-sm leading-relaxed text-ink2">{group.intro}</p> : null}
                    <ul className="space-y-3">
                      {topics.map((t) => (
                        <li key={t.slug} className="rule-t pt-3">
                          <a href={`/lab/technology/${t.slug}/`} className="link font-semibold">
                            {t.name}
                          </a>
                          <p className="mono mt-1 text-sm text-ink3">
                            {t.doesNotFit.length} documented limitations · {t.sources.length} sources · verified{' '}
                            {formatVerified(t.verifiedOn)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="tech-sources" className="mb-12 max-w-[52rem]">
              <h2 id="tech-sources" className="h2 mb-4">
                Where the {sourceTotal} sources point
              </h2>
              <p className="mb-5 max-w-[68ch] text-ink2">
                Counted by the site that hosts each link, across every explainer. Agency pages, statutes and peer-reviewed
                papers carry most of the weight. Patent filings appear where a manufacturer&rsquo;s own filing documents
                a weakness its marketing leaves out, such as false triggers on electronic rodent traps.
              </p>
              <div className="overflow-x-auto rounded-[var(--radius)] border border-rule">
                <table className="w-full min-w-[28rem] text-left text-sm">
                  <thead className="bg-stock2 text-ink">
                    <tr>
                      <th scope="col" className="px-4 py-3">
                        Source type
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Links
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule text-ink2">
                    {sources.map((s) => (
                      <tr key={s.kind}>
                        <th scope="row" className="px-4 py-3 font-normal">
                          {SOURCE_KIND_LABEL[s.kind]}
                        </th>
                        <td className="px-4 py-3">{s.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {fumigant ? (
              <section aria-labelledby="tech-number" className="mb-12 max-w-[68ch]">
                <h2 id="tech-number" className="h2 mb-4">
                  What a sourced limit looks like
                </h2>
                <p className="text-ink2">
                  Take fumigation. EPA&rsquo;s page on{' '}
                  <a href={EPA_SF_CLEARANCE} className="link" rel="noopener">
                    sulfuryl fluoride clearance devices
                  </a>{' '}
                  (updated 26 February 2026) treats a structure as cleared at a reading of 1 ppm or less in the
                  breathing zones of each room, meaning the places people usually stand, sit or lie down. That is the
                  hard number the job turns on. The{' '}
                  <a href={`/lab/technology/${fumigant.slug}/`} className="link">
                    {fumigant.name.toLowerCase()}
                  </a>{' '}
                  explainer then spends its second list on what the reading cannot tell you, because a clearance reading
                  describes the air, not every void in the building.
                </p>
              </section>
            ) : null}
          </>
        )}

        {pending.length ? (
          <section aria-labelledby="tech-pending" className="rule-t mt-12 max-w-[68ch] pt-6">
            <h2 id="tech-pending" className="h2 mb-3">
              Not written yet
            </h2>
            <p className="prose-bulletin mb-4">
              These are queued, in priority order. Priority is set by purchase value and by how poor the existing
              independent coverage is. If you run one of these daily, you know things the research does not, and that
              is worth more to this section than another literature review.
            </p>
            <ul className="mb-6 space-y-2 text-ink2">
              {pending.map((p) => (
                <li key={p.slug}>
                  <span className="font-semibold text-ink">{p.label}.</span>
                  {p.scope ? <> {p.scope}</> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[52ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Run one of these on your accounts?</span> Tell the crew in the{' '}
            {site.discord.name} what the brochure leaves out. For the rest of the Lab, see the{' '}
            <a href="/lab/software/" className="link">
              software guides
            </a>{' '}
            and{' '}
            <a href="/lab/crew-picks/" className="link">
              crew picks
            </a>
            .
          </p>
          <DiscordButton>Tell us what the brochure leaves out</DiscordButton>
        </div>
      </div>
    </>
  );
}
