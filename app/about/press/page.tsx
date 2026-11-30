import type { Metadata } from 'next';
import { MILESTONES, PRESS, formatMilestoneDate } from '@/lib/content/timeline';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { DiscordButton } from '@/components/community/Discord';
import { site } from '@/lib/site.config';
import { EPISODES } from '@/lib/content/podcast';

export const metadata: Metadata = pageMeta({
  title: 'Press',
  description:
    'What we are, who to contact, what we can speak to on the record, and where to find brand assets. Written for journalists covering the pest management industry.',
  path: '/about/press/',
});

/**
 * Feeds the Reviews dimension — the chronic weak spot across the whole portfolio. Off-page
 * proof does not accumulate by itself; a press page that makes a journalist's job easy is the
 * cheapest way to start it.
 *
 * Every fact on the sheet below is a site.config.ts token (name, founding date, owner, member
 * figures and their dates, contact routes) or a dated entry in lib/content/timeline.ts. The
 * "not a trade association" line is the owner boundary recorded in site.config.ts (community)
 * and already stated on /about/. Member-name rule: lib/content/events-feed.ts header.
 */

/** Milestones a reporter is most likely to need, by their timeline.ts date. */
const KEY_DATES = ['2024-12-14', '2025-02-20', '2025-03-11', '2025-03-28', '2025-06-01', '2025-10', '2025-11-04', '2026-07-07'];

export default function PressPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Trust', href: '/about/' },
    { name: 'Press', href: '/about/press/' },
  ];
  const graph = buildGraph({ path: '/about/press/', pageType: 'AboutPage', crumbs });
  const keyDates = MILESTONES.filter((m) => KEY_DATES.includes(m.date));
  const c = site.community;

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell datasheet pb-16">
        <article>
          <p className="eyebrow mb-3">Trust</p>
          <h1 className="display mb-6">Press</h1>

          <div className="prose-bulletin">
            <h2 className="h2 mt-8 mb-3">In one line</h2>
            <p>
              {site.name} is the public home of {site.shortName}, a free Discord community for people in pest
              control. {c.origin}
            </p>

            <h2 className="h2 mt-10 mb-3">Fact sheet</h2>
            <p>
              Each figure carries its date and where it comes from, so you can quote it as of that
              date.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border border-ink bg-paper text-sm">
              <caption className="sr-only">{`Facts about ${site.shortName} for reporters`}</caption>
              <tbody>
                <tr className="rule-t">
                  <th scope="row" className="w-36 px-3 py-2 text-left align-top font-semibold">Name</th>
                  <td className="px-3 py-2">
                    {site.name}. Short form: {site.shortName}.
                  </td>
                </tr>
                <tr className="rule-t">
                  <th scope="row" className="px-3 py-2 text-left align-top font-semibold">Founded</th>
                  <td className="px-3 py-2">
                    {formatMilestoneDate(site.founded)}, the date the owner gives. The Discord server
                    itself opened on {formatMilestoneDate('2024-12-14')}.
                  </td>
                </tr>
                <tr className="rule-t">
                  <th scope="row" className="px-3 py-2 text-left align-top font-semibold">Owner</th>
                  <td className="px-3 py-2">
                    <a href="/about/team/marcus-scruggs/" className="link">
                      {site.founder.name}
                    </a>
                    : {site.founder.role}.
                  </td>
                </tr>
                <tr className="rule-t">
                  <th scope="row" className="px-3 py-2 text-left align-top font-semibold">Members</th>
                  <td className="px-3 py-2">
                    {c.members} in the Discord, as reported by the owner in {c.membersAsOf}, with{' '}
                    {c.weeklyActive} active in a typical week (his estimate, not a measured figure).
                    The <a href="/partners/" className="link">partners page</a> shows Discord&rsquo;s
                    live count, so the two can differ.
                  </td>
                </tr>
                <tr className="rule-t">
                  <th scope="row" className="px-3 py-2 text-left align-top font-semibold">Where it lives</th>
                  <td className="px-3 py-2">
                    The Discord server, the podcast on{' '}
                    <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="link">
                      YouTube<span className="sr-only"> (opens in a new tab)</span>
                    </a>{' '}
                    and{' '}
                    <a href={site.social.spotify} target="_blank" rel="noopener noreferrer" className="link">
                      Spotify<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    , a{' '}
                    <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="link">
                      Facebook group<span className="sr-only"> (opens in a new tab)</span>
                    </a>{' '}
                    and this site.
                  </td>
                </tr>
                <tr className="rule-t">
                  <th scope="row" className="px-3 py-2 text-left align-top font-semibold">What it isn&rsquo;t</th>
                  <td className="px-3 py-2">
                    An accredited body, a certifying organisation or a trade association. Please
                    don&rsquo;t describe it as one.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="prose-bulletin">
            <h2 className="h2 mt-10 mb-3">In the owner&rsquo;s words</h2>
            <p>The first paragraph of the mission statement, verbatim. Quote it as written.</p>
            <blockquote className="border-l-2 border-blood pl-4 text-ink2">
              <p>{site.mission[0]}</p>
            </blockquote>

            <h2 className="h2 mt-10 mb-3">Dates worth getting right</h2>
            <p>
              The community is older than this website. These are the dates reporters most often
              need; the <a href="/about/#since">full timeline</a> is on the About page.
            </p>
            <ul>
              {keyDates.map((m) => (
                <li key={m.date}>
                  <span className="font-semibold text-ink">{formatMilestoneDate(m.date)}:</span> {m.title}
                </li>
              ))}
            </ul>

            <h2 className="h2 mt-10 mb-3">What we can speak to</h2>
            <ul>
              <li>State-by-state applicator licensing and continuing-education requirements, and how they differ.</li>
              <li>Technician recruitment and retention, and what the work actually pays.</li>
              <li>Adoption of monitoring technology, sensor networks and field-service software in the trade.</li>
              <li>What working technicians say about regulatory changes, drawn from the forums.</li>
            </ul>

            <h2 className="h2 mt-10 mb-3">What you can have</h2>
            <ul>
              <li>
                The badge logo, banner and wordmark, linked in the panel beside this page.
              </li>
              <li>
                An interview with {site.founder.name}. He has been a guest on {EPISODES.length} other
                shows on YouTube and on Insight Radio, and Professional Pest Controller ran an
                interview with him about how {site.shortName} works. His{' '}
                <a href="/about/team/marcus-scruggs/">profile</a> lists them with dates.
              </li>
              <li>
                Event dates, formats and posters. Every event has its own page in the{' '}
                <a href="/arena/tournaments/">tournament archive</a>.
              </li>
              <li>
                Current sponsors on the <a href="/partners/">partners page</a>, and a page for each
                sponsor, past or current, written by {site.shortName}.
              </li>
            </ul>

            <h2 className="h2 mt-10 mb-3">What we will not do</h2>
            <p>
              We do not provide member contact details to journalists, and we do not quote a
              forum post without the member&rsquo;s permission, including posts that are publicly
              readable. Members write here expecting to be talking to their trade.
            </p>
            <p>
              We also don&rsquo;t name members for you. A member&rsquo;s name appears on this site
              only when that member has put it forward, which is why league results show places
              and points rather than players. If you want to talk to members, ask in the Discord
              and let them come to you.
            </p>

            <h2 className="h2 mt-10 mb-3">How to reach us</h2>
            <p>
              {site.contact.press ? (
                <>
                  Email <a href={`mailto:${site.contact.press}`}>{site.contact.press}</a>.
                </>
              ) : (
                <>
                  There is no press inbox yet. Message {site.shortName} on{' '}
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  , or join the {site.discord.name} and ask for {site.founder.name.split(' ')[0]}.
                </>
              )}
            </p>
          </div>
          <div className="mt-6">
            <DiscordButton variant="ghost">Join the {site.discord.name}</DiscordButton>
          </div>
        </article>

        <aside className="space-y-6 pt-10">
          <LabelBlock
            title="Media contact"
            specs={[
              {
                label: 'Contact',
                value: site.contact.press ? (
                  <a href={`mailto:${site.contact.press}`} className="link">{site.contact.press}</a>
                ) : (
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                    Message {site.shortName} on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ),
              },
              {
                label: 'Brand assets',
                value: (
                  <>
                    <a href="/brand/logo-1200.jpg" className="link">Badge logo, 1200px</a>
                    {' · '}
                    <a href="/brand/ltk-banner.jpg" className="link">Banner</a>
                    {' · '}
                    <a href="/brand/ltk-wordmark-1920.jpg" className="link">Wordmark, 1920px</a>
                  </>
                ),
              },
              {
                label: 'Coverage',
                value: (
                  <>
                    {PRESS.map((p) => (
                      <span key={p.url}>
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">
                          {p.outlet} ({p.issue})
                        </a>
                        {' · '}
                      </span>
                    ))}
                    {EPISODES.map((e, i) => (
                      <span key={e.slug}>
                        {i ? ' · ' : ''}
                        <a href={`https://www.youtube.com/watch?v=${e.youtubeId}`} target="_blank" rel="noopener noreferrer" className="link">
                          {e.show}
                        </a>
                      </span>
                    ))}
                  </>
                ),
              },
            ]}
          />
        </aside>
      </div>
    </>
  );
}
