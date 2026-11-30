import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { DiscordButton } from '@/components/community/Discord';
import { EDITOR, EDITOR_IS_NAMED } from '@/lib/content/editorial';
import { NATIONAL_BASELINE } from '@/lib/content/salary';
import { formatVerified } from '@/lib/utils';

export const metadata: Metadata = pageMeta({
  title: 'Editorial standards',
  description:
    'What counts as a source, how Verified and Updated dates work, who signs pages, how gaps, member reports and corrections are handled, and where sponsors stop.',
  path: '/about/editorial-standards/',
});

/**
 * The page every "Reviewed by" line links to (EDITOR.path). It describes the process the repo
 * actually runs, and nothing else:
 *   - Sources: docs/CONTENT-RESEARCH.md ("The one rule", primary and never-a-source lists,
 *     acceptance checklist) and the header of lib/content/wire.ts.
 *   - Dates: components/ui/QuickAnswer.tsx, lib/schema/entities.ts (dateModified = visible
 *     date), CLAUDE.md §7 (study material is "Updated", never "Verified"), wire.ts effectiveOn,
 *     lib/content/salary.ts NATIONAL_BASELINE.
 *   - Byline: lib/content/editorial.ts. While EDITOR_IS_NAMED is false the page must say plainly
 *     that no named reviewer is in the chair (REGISTRY R-05, R-06). Do not reintroduce a claim
 *     that named reviewers sign pages until they do.
 *   - Gaps: LabelBlock null state; NM and KS fee notes in lib/content/state-research.ts.
 *   - Member reports and photos: lib/content/community.ts header, docs/CONTENT-RESEARCH.md
 *     (Discord content pack), lib/content/gear-images.ts.
 *   - Sponsored content: docs/CONTENT.md. Corrections and URLs: existing policy, CLAUDE.md §2.7.
 * The repo states no policy on AI-assisted drafting, so this page makes no claim about it.
 */

const PRIMARY = [
  'State agency pages, and state statutes and administrative codes on official sites',
  'Published rules, in the Federal Register, the eCFR or a state register',
  'Federal agencies: EPA (including registration documents), USDA, FWS, FAA and the Bureau of Labor Statistics',
  'The product label, including a registrant’s label revision',
  'University extension and land-grant pesticide safety programs',
  'Peer-reviewed papers, patents, and a standards body’s own published standard',
];

export default function EditorialStandardsPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Trust', href: '/about/' },
    { name: 'Editorial standards', href: '/about/editorial-standards/' },
  ];
  const graph = buildGraph({ path: '/about/editorial-standards/', pageType: 'AboutPage', crumbs });
  const bls = NATIONAL_BASELINE;

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell datasheet pb-16">
        <article>
          <p className="eyebrow mb-3">Trust</p>
          <h1 className="display mb-6">Editorial standards</h1>

          <p className="lede mb-8">
            People act on what this site publishes. A technician checks a renewal deadline; an
            owner checks whether a rule changed. A wrong licensing figure can cost a reader their
            licence, and a missing one costs nothing. So every rule below leans toward leaving a
            field blank over filling it with a guess.
          </p>

          <div className="prose-bulletin">
            <h2 className="h2 mb-3 mt-10">What counts as a source</h2>
            <p>
              Every fact traces to a primary source that somebody actually opened and read. For
              this trade, that means:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-5">
              {PRIMARY.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p>
              What never counts as the citation: CEU vendors, SEO blogs, manufacturer marketing and
              newsletters, other pest companies&rsquo; sites, distributor emails, trade press
              summaries, forum posts, Wikipedia and AI summaries. Any of them can tell us where to
              look. None of them is what we cite. In our first round of state research, every error
              we caught traced back to a CEU vendor&rsquo;s page ranking on the first page of search
              results.
            </p>
            <p>
              On the <a href="/wire/">Wire</a>, the primary-source link is a required field in the
              data, so a regulatory item without one can&rsquo;t ship.
            </p>

            <h2 className="h2 mb-3 mt-10">How dates work</h2>
            <ul className="mb-4 list-disc space-y-2 pl-5">
              <li>
                <strong>Verified</strong> appears on state licensing and CEU records. It is the date
                the record was checked against its sources, and it is the same value as the date in
                the page&rsquo;s structured data, so a reader and a search engine see one date.
              </li>
              <li>
                <strong>Updated</strong> appears on study material such as{' '}
                <a href="/academy/ace/">ACE exam prep</a>. Study notes aren&rsquo;t a verified
                regulatory claim, so they never carry a Verified stamp.
              </li>
              <li>
                Wire items are dated by when a change takes effect, not when we noticed it. A
                proposal or an EPA decision with no effective date carries its publication or
                decision date instead.
              </li>
              <li>
                Pay figures come from the Bureau of Labor Statistics and carry the BLS reference
                period, currently {bls.referencePeriod}. We last checked them against bls.gov on{' '}
                {formatVerified(bls.verifiedOn)}. The pages also list what BLS leaves out:
                self-employed workers aren&rsquo;t counted, so owner-operators are missing, and
                overtime premium isn&rsquo;t in the wage figures.
              </li>
            </ul>

            <h2 className="h2 mb-3 mt-10">Who signs the work</h2>
            {EDITOR_IS_NAMED ? (
              <p>
                Regulatory and study pages are signed by {EDITOR.name}, and the &ldquo;Reviewed
                by&rdquo; line on each page links to that person&rsquo;s page and credentials.
              </p>
            ) : (
              <>
                <p>
                  Regulatory and study pages are signed &ldquo;{EDITOR.name}&rdquo;. That is the
                  honest byline for now. A named editorial lead and a panel of credentialed subject
                  reviewers have not been appointed yet, and we will not put a person&rsquo;s name
                  on a page they haven&rsquo;t reviewed. Until they are in place, the
                  &ldquo;Reviewed by&rdquo; line links here, so you can see exactly what that review
                  covers. In the structured data, the byline points to the organisation rather than
                  to a person. When named reviewers are appointed, their names replace the team
                  byline across the site in one change.
                </p>
                <p>What the team review covers today:</p>
                <ul className="mb-4 list-disc space-y-1 pl-5">
                  <li>Every claim has a primary-source link that was opened and says what the page says.</li>
                  <li>Anything uncertain is left blank with a note, never guessed.</li>
                  <li>The verification date is recorded with the record.</li>
                  <li>A person reviews each research batch before it goes live. Research never publishes itself.</li>
                  <li>
                    Values with a legal, regulatory or financial character need a human sign-off
                    before they go live. Code review doesn&rsquo;t count as sign-off.
                  </li>
                </ul>
              </>
            )}

            <h2 className="h2 mb-3 mt-10">Gaps and conflicts</h2>
            <p>
              When a figure isn&rsquo;t verified, the page shows &ldquo;Not verified yet&rdquo; where
              the number would be. When two official sources disagree, we don&rsquo;t pick the
              convenient one. New Mexico&rsquo;s rule and its agency&rsquo;s web page list different
              licence fees, so our New Mexico record carries no fee. Kansas fee rules contain
              reversion clauses we couldn&rsquo;t confirm as current, so those fees stay blank too.
            </p>
            <p>
              Behind every state record and Wire item sits a maintainer&rsquo;s note: what was
              opened, what conflicted, what needs a recheck. The notes aren&rsquo;t shown on the
              page, but they are why a record says what it says, and they are what a reported error
              gets checked against.
            </p>

            <h2 className="h2 mb-3 mt-10">Member reports are labelled as member reports</h2>
            <p>
              Crew picks, pay and pricing talk and pest ID notes that come from the Discord are
              member reports, not verified data, and the pages say so. Each one carries a role and
              a date, never a Discord handle, and it is paraphrased rather than quoted. A price or a
              pay figure is what a member said on the date shown, not a market rate. Wherever a
              product comes up, the page notes that the label is the law.
            </p>
            <p>
              Photos from the Discord are used with the community&rsquo;s approval. In the first
              review, 52 of 324 were left out for showing people, licence plates, business names or
              graphic content, or for being screenshots, blurry or duplicates. Product images on{' '}
              <a href="/lab/crew-picks/">crew picks</a> are the brand&rsquo;s or a retailer&rsquo;s
              own, credited and linked, and any image a brand objects to comes down.
            </p>

            <h2 className="h2 mb-3 mt-10">Sponsored content</h2>
            <p>
              Sponsored content is labelled at the top of the page, naming the sponsor, and it
              never appears inside Lab reviews or head-to-head comparisons; their independence is
              the point of them. The <a href="/about/sponsorship-policy/">sponsorship policy</a> has
              the full wall, and the <a href="/about/review-methodology/">review methodology</a>{' '}
              covers testing.
            </p>

            <h2 className="h2 mb-3 mt-10">Corrections</h2>
            <p>
              Errors are corrected in place with a dated correction note, not silently overwritten.
              Page addresses don&rsquo;t change once published. If one ever has to move, it
              redirects, so a link someone saved keeps working. To report an error, tell us the
              page, the line, and the primary source that shows the right answer; the{' '}
              <a href="/about/contact/">contact page</a> has the details. If your state changed a
              rule and our page hasn&rsquo;t caught up, we would rather hear it from you early.
            </p>
          </div>

          <div className="mt-10">
            <DiscordButton>Flag an error in the Discord</DiscordButton>
          </div>
        </article>

        <aside className="space-y-6 pt-10">
          <LabelBlock
            title="At a glance"
            specs={[
              { label: 'Sources', value: 'Primary only' },
              { label: 'Regulatory records', value: 'Verified date, same as structured data' },
              { label: 'Study material', value: 'Updated, never Verified' },
              {
                label: 'Byline',
                value: EDITOR_IS_NAMED ? EDITOR.name : `${EDITOR.name}; no named reviewer yet`,
              },
              { label: 'Unverified figures', value: 'Left blank, never estimated' },
              { label: 'Sponsored content', value: 'Labelled at the top; never in reviews' },
            ]}
          />
          <p className="mono text-ink3">
            Related:{' '}
            <a className="text-field underline underline-offset-2" href="/about/sponsorship-policy/">
              sponsorship policy
            </a>
            {' · '}
            <a className="text-field underline underline-offset-2" href="/about/review-methodology/">
              review methodology
            </a>
          </p>
        </aside>
      </div>
    </>
  );
}
