import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { sponsorTierEntities } from '@/lib/schema/entities';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { DiscordButton } from '@/components/community/Discord';
import { TIERS } from '@/lib/content/partners';
import { EVENTS } from '@/lib/content/events-feed';
import { site } from '@/lib/site.config';

/**
 * Partners → Sponsorship tiers.
 *
 * Offer nodes ship WITHOUT price until R-16 resolves. sponsorTierEntities() omits the price
 * field entirely rather than emitting a placeholder, because a wrong price in structured data
 * is worse than no price: it gets cached, quoted back at you, and shown in results.
 *
 * Pricing anchor (R-16): a company sponsoring an NPMA event without exhibiting commits ≥$7,500
 * for one-time attendee-list access at a ~3,500-attendee show. We are selling 365 days and a
 * behavioural relationship, not four days and a list. Price against the exhibit-plus-sponsorship
 * line, never against a banner ad.
 *
 * Copy sources (2026-11-30): placements from app/partners/page.tsx (PLACEMENTS) and
 * lib/content/inventory.ts (status 'running'); examples from lib/content/events-feed.ts (Apex
 * poster logos, fantasy league graphics), timeline.ts (first sponsored tournament, #our-sponsors
 * date), podcast.ts (Halo 3 stream title names its sponsors) and gallery.ts (Nisus prize jug);
 * the tier rule from lib/content/partners.ts; the limits from app/about/sponsorship-policy/page.tsx
 * and docs/CONTENT.md (no sponsored content inside /lab/reviews/ or /lab/compare/). No prices: R-16.
 */

const S = site.shortName;

export const metadata: Metadata = pageMeta({
  title: 'Sponsorship',
  description:
    `What ${site.shortName} sponsorship includes today, the three tiers on offer, and the lines money never crosses: Lab scores, editorial, forum moderation and member data.`,
  path: '/partners/sponsorship/',
});

export default function SponsorshipPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Partners', href: '/partners/' },
    { name: 'Sponsorship', href: '/partners/sponsorship/' },
  ];
  const graph = buildGraph({
    path: '/partners/sponsorship/',
    crumbs,
    primary: sponsorTierEntities(
      TIERS.map((t) => ({ path: '/partners/sponsorship/', name: t.name, description: t.summary })),
    ),
  });
  const sponsoredEvents = EVENTS.filter((e) => e.sponsors.length).length;

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell pb-16">
        <p className="eyebrow mb-3">Partners · Sponsorship</p>
        <h1 className="display mb-6 max-w-[16ch]">Sponsorship</h1>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <p className="prose-bulletin">
            Sponsorship here is visible, labelled and bounded. You get a clearly-marked presence
            in front of an audience of working pest control professionals. You do not get editorial
            coverage, Lab placement, a review score, a forum presence, or anything shaped to look
            like a recommendation from us.
          </p>
          <LabelBlock title="What sponsorship never buys" signal="danger">
            Editorial coverage · Lab placement or scores · Forum posts or member data · Search
            ranking within the site · Removal of a negative finding.{' '}
            <a href="/about/sponsorship-policy/" className="text-field underline underline-offset-2">
              Full policy
            </a>
          </LabelBlock>
        </div>

        <section aria-labelledby="today" className="prose-bulletin mt-12 max-w-[68ch]">
          <h2 id="today" className="h2 mb-3">
            What a sponsor gets today
          </h2>
          <p>
            Every sponsor credited on this site is credited for events it backed. {sponsoredEvents}{' '}
            sponsored events sit in the{' '}
            <a href="/arena/tournaments/" className="link">
              tournament archive
            </a>
            , starting with the Fall Guys night SiteOne Landscape Supply presented on March 28, 2025.
            This is what backing one has meant in practice.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Your logo on the poster.</strong> The poster for the{' '}
              <a href="/arena/tournaments/apex-legends-2026/" className="link">
                Apex Legends weekend
              </a>{' '}
              in February 2026 carried four sponsor logos: Steri-Fab, Pest Patrol, Polaris Pest Group
              and Swarm.
            </li>
            <li>
              <strong>Your name on the stream.</strong> The Halo 3 night on June 21, 2025 went out
              live on the {S} YouTube channel under a title naming its two sponsors, Pest Patrol and
              Steri-Fab.
            </li>
            <li>
              <strong>A season-long credit.</strong> The 2026{' '}
              <a href="/arena/tournaments/fantasy-football-2026/" className="link">
                fantasy football league
              </a>{' '}
              puts a &ldquo;Sponsored by&rdquo; line on every weekly results graphic.
            </li>
            <li>
              <strong>A standing post in the Discord.</strong> The #our-sponsors channel opened on
              November 4, 2025, and each sponsor keeps an introduction there for every member to
              read.
            </li>
            <li>
              <strong>Your gear in the prize pool.</strong> Nisus put its name on an {S} prize jug.
              Prize details are posted in the Discord, where contest rules apply.
            </li>
            <li>
              <strong>A page on this site.</strong> Your logo in the sponsor row at the foot of
              every page and on the home and events pages, plus a sponsor page listing what you
              backed, like the one for{' '}
              <a href="/partners/polaris/" className="link">
                Polaris Pest Group
              </a>
              .
            </li>
          </ul>
          <p>
            The full list, including newer slots nobody has booked yet such as the Daily Drop and
            the Arena games, is on{' '}
            <a href="/partners/inventory/" className="link">
              what you can sponsor
            </a>
            .
          </p>
        </section>

        <h2 className="h2 mb-3 mt-12">Tiers</h2>
        <p className="mb-5 max-w-[68ch] text-ink2">
          For something longer than one event, there are three tiers, each building on the one
          before. Everything in a tier has to be deliverable without touching editorial. If an
          inclusion would need an editorial decision to change, it doesn&rsquo;t go in a tier.
        </p>
        <ul className="grid gap-px bg-rule md:grid-cols-3">
          {TIERS.map((t) => (
            <li key={t.name} className="bg-paper p-5">
              <p className="eyebrow mb-2">{t.name}</p>
              <p className="mb-3 text-sm text-ink2">{t.summary}</p>
              <ul className="space-y-1 text-sm">
                {t.includes.map((inc) => (
                  <li key={inc} className="rule-t pt-1">{inc}</li>
                ))}
              </ul>
              {/* R-16: price intentionally absent from page AND schema. */}
              <p className="mono rule-t mt-3 pt-2 text-ink3">Pricing on request</p>
            </li>
          ))}
        </ul>

        <section aria-labelledby="limits" className="prose-bulletin mt-12 max-w-[68ch]">
          <h2 id="limits" className="h2 mb-3">
            Where the money stops
          </h2>
          <p>
            A sponsor can put its name on a tournament, a league or a course. It can&rsquo;t buy a
            Lab score, a place in a comparison or a say in its criteria, a moderation call in the
            forums, or a news decision on the Wire. Sponsored content never runs inside Lab
            reviews or comparisons at all, because their independence is what makes the rest of
            this inventory worth buying.
          </p>
          <p>
            Underwriting works the same way. A company that underwrites a session series gets its
            name on it and a seat at the sessions. It doesn&rsquo;t pick the instructor, review the
            curriculum, approve slides or see the material before it runs.
          </p>
          <p>
            Where a founding partner holds category exclusivity, that covers sponsorship slots only.
            A competitor&rsquo;s product can still be reviewed and compared, and if it&rsquo;s
            better, the review will say so. The Research tier follows the same rule: the sponsor
            sees findings early but has no control over them, and they&rsquo;re published whichever
            way they fall.
          </p>
          <p>
            Audience data goes to sponsors in aggregate only: how many members and what kinds of
            work they do. No tier gives a sponsor names, emails or licence numbers.
          </p>
        </section>

        <section aria-labelledby="labels" className="prose-bulletin mt-12 max-w-[68ch]">
          <h2 id="labels" className="h2 mb-3">
            How you&rsquo;ll be labelled
          </h2>
          <p>
            Sponsored content is labelled at the top of the page and names the sponsor, never in a
            grey line at the bottom. A disclosure a reader has to hunt for doesn&rsquo;t count. Each
            sponsor page says up front that {S} wrote it, and every link from it to the
            sponsor&rsquo;s own site is tagged as a sponsored link.
          </p>
          <p>
            Prices aren&rsquo;t published on the site yet. Tell us what you want to back and when,
            and we&rsquo;ll work out what fits. If you&rsquo;d rather see who you&rsquo;d be reaching
            first, start with the audience page.
          </p>
        </section>

        <div className="rule-t mt-12 flex flex-wrap gap-3 pt-6">
          <a href="/about/contact/" className="btn">Start a conversation</a>
          <a href="/partners/audience/" className="btn btn--ghost">See the audience</a>
          <DiscordButton variant="ghost">Message us on Discord</DiscordButton>
        </div>
      </div>
    </>
  );
}
