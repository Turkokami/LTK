import type { Metadata } from 'next';
import { Fragment } from 'react';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { INDEXED_STATES, STATES } from '@/lib/content/states';
import { StateGrid } from '@/components/site/StateGrid';
import { site } from '@/lib/site.config';

/**
 * /community/chapters/ — how state chapters work. Indexed.
 *
 * No 50-state link grid here, on purpose: the /community/chapters/:state/ pages are noindexed
 * until chapters form, and each one is already linked from its own state's licensing, CEU, jobs
 * and regulatory pages. The only state links on this page go to the indexed Wave 1 licensing pages.
 *
 * Sources: chapter process and member-organised meetups (app/community/chapters/[state]/page.tsx);
 * quarterly meetups and career days (app/community/events/page.tsx); first in-person tournament,
 * PestWorld 2025 house, 2026 career day and college fair (lib/content/timeline.ts); state pages
 * checked against each agency and dated (app/page.tsx); informal, not an accredited body or trade
 * association (app/about/page.tsx); chapter meetup sponsorship is labelled
 * (app/about/sponsorship-policy/page.tsx, lib/content/partners.ts); Wave 1 depth
 * (lib/content/start-company.ts, docs/CONTENT-RESEARCH.md).
 */

const PATH = '/community/chapters/';

export const metadata: Metadata = pageMeta({
  title: 'State chapters: find pest control pros near you',
  description: `${site.shortName} state chapters: local meetups, regional regulatory updates and the pest control pros working near you. Start your state’s chapter in the ${site.discord.name}.`,
  path: PATH,
});

export default function ChaptersIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Community', href: '/community/' },
    { name: 'Chapters', href: PATH },
  ];
  const graph = buildGraph({ path: PATH, pageType: 'CollectionPage', crumbs });
  const wave1 = [...INDEXED_STATES].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">Community &middot; Chapters</p>
        <h1 className="display mb-4 max-w-[16ch]">Your state. Your crew.</h1>
        <p className="lede mb-8">
          Chapters are where the national community goes local: who&rsquo;s working near you, what changed in
          your state and who&rsquo;s getting together. They run on members, not staff. If you want one near
          you, say so in the {site.discord.name} and we&rsquo;ll help you start it.
        </p>
        <div className="mb-14">
          <DiscordButton size="lg">Start your state&rsquo;s chapter</DiscordButton>
        </div>

        <div className="max-w-[68ch] text-ink2">
          <section aria-labelledby="how-start" className="mb-12">
            <h2 id="how-start" className="h2 mb-3 text-ink">
              How a chapter starts
            </h2>
            <ol className="list-decimal space-y-3 pl-5">
              <li>
                Say where you work. Post in the Discord that you&rsquo;re running routes in, say, Ohio or
                Arizona, and ask who else is.
              </li>
              <li>
                Find the others. A chapter starts with the first few people in a state who raise their hand.
              </li>
              <li>
                Plan something small. Chapter meetups are organised by members. Tell us you want to run one and
                we&rsquo;ll help with the logistics and the invitations.
              </li>
            </ol>
          </section>

          <section aria-labelledby="what-for" className="mb-12">
            <h2 id="what-for" className="h2 mb-3 text-ink">
              What a chapter is for
            </h2>
            <p className="mb-4">
              Knowing who works near you. That means techs, managers and owners in the same market, competitors
              included; the house rules welcome them. A lot of what&rsquo;s worth knowing is local: who&rsquo;s
              hiring, where people sit the licence exam, which CEU classes run within driving distance.
            </p>
            <p className="mb-4">
              Keeping up with your state. Licensing and CEU rules are set state by state, and so are plenty of
              the changes that land on the{' '}
              <a href="/wire/regulatory/" className="link">
                regulatory wire
              </a>
              . The state licensing and CEU pages on this site are each checked against the state agency and
              dated. If what you see in the field doesn&rsquo;t match them, a chapter is the place to raise it,
              and the Discord is where to tell us.
            </p>
            <p>
              Getting together. A chapter meetup doesn&rsquo;t need to be bigger than the quarterly meetups{' '}
              {site.shortName} already runs: beer and wings, an arcade, whatever gets people in a room.
            </p>
          </section>

          <section aria-labelledby="already-met" className="mb-12">
            <h2 id="already-met" className="h2 mb-3 text-ink">
              Where members have already met
            </h2>
            <p className="mb-4">
              The first in-person {site.shortName} tournament was a Warhammer 40,000 Kill Team day with a
              painting contest, on June 1, 2025, at Dragon&rsquo;s Lair Comics &amp; Fantasy in Houston. At
              PestWorld 2025, members from across the country met face to face at the {site.shortName} house. In
              2026, {site.shortName} took the trade to a middle school career day and a college and career fair.
            </p>
            <p>
              The photos are in{' '}
              <a href="/community/gallery/" className="link">
                {site.shortName} in pictures
              </a>
              , and what&rsquo;s coming up is on{' '}
              <a href="/community/events/" className="link">
                what&rsquo;s on
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="meantime" className="mb-12">
            <h2 id="meantime" className="h2 mb-3 text-ink">
              Your state&rsquo;s rules in the meantime
            </h2>
            <p className="mb-4">
              While a chapter forms, the reference pages do the homework:{' '}
              <a href="/academy/licensing/" className="link">
                licensing requirements
              </a>
              ,{' '}
              <a href="/academy/ceu/" className="link">
                CEU requirements
              </a>
              ,{' '}
              <a href="/wire/regulatory/" className="link">
                regulatory updates
              </a>{' '}
              and{' '}
              <a href="/trade/jobs/" className="link">
                jobs
              </a>
              , state by state. Each state&rsquo;s chapter page links straight to that state&rsquo;s versions.
            </p>
            {wave1.length ? (
              <p>
                {wave1.map((s, i) => (
                  <Fragment key={s.code}>
                    {i === 0 ? '' : i === wave1.length - 1 ? ' and ' : ', '}
                    <a href={`/academy/licensing/${s.slug}/`} className="link">
                      {s.name}
                    </a>
                  </Fragment>
                ))}{' '}
                are furthest along so far, with regulatory updates and a guide to{' '}
                <a href="/trade/start/" className="link">
                  starting a company
                </a>{' '}
                on top of licensing and CEUs.
              </p>
            ) : null}
          </section>

          <section aria-labelledby="isnt" className="mb-4">
            <h2 id="isnt" className="h2 mb-3 text-ink">
              What a chapter isn&rsquo;t
            </h2>
            <p className="mb-4">
              {site.shortName} is an informal community. It isn&rsquo;t an accredited body, a certifying
              organisation or a trade association, and a chapter isn&rsquo;t a branch of your state&rsquo;s pest
              control association. If your state has one, it&rsquo;s worth knowing them as well.
            </p>
            <p>
              Chapter talk happens in the Discord, so the{' '}
              <a href="/about/code-of-conduct/" className="link">
                house rules
              </a>{' '}
              apply there like anywhere else in it. Companies can sponsor chapter meetups; if one backs yours,
              the sponsorship gets labelled, as the{' '}
              <a href="/about/sponsorship-policy/" className="link">
                sponsorship policy
              </a>{' '}
              sets out.
            </p>
          </section>
        </div>

        <section aria-labelledby="pick-state" className="mt-12">
          <h2 id="pick-state" className="h2 mb-4 text-ink">
            Find your state&rsquo;s chapter
          </h2>
          <StateGrid states={STATES} hrefFor={(s) => `${PATH}${s.slug}/`} verifiedLabel="Rules verified" />
        </section>
      </div>
    </>
  );
}
