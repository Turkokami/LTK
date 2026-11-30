import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { OWNER_TOPICS, type OwnerTopic } from '@/lib/content/owner-topics';
import { OWNER_STAGES, citeLabel } from '@/lib/content/trade-owner-stages';
import { START_COMPANY } from '@/lib/content/start-company';
import { STATES } from '@/lib/content/states';
import { formatVerified } from '@/lib/utils';
import { abs, site } from '@/lib/site.config';

/** /trade/owners/: index of owner topics, grouped by when an owner usually needs them. */

const PATH = '/trade/owners/';

export const metadata: Metadata = pageMeta({
  title: 'Running a pest control company',
  description:
    'Plain answers for owners and managers: hiring, insurance, vehicles and hazmat, records, OSHA, and buying or selling a company, sourced to the rules that apply.',
  path: PATH,
});

function TopicCard({ t }: { t: OwnerTopic }) {
  return (
    <li>
      <a href={`/trade/owners/${t.slug}/`} className="card group block h-full p-5">
        <h3 className="h3 mb-2 group-hover:text-blood">{t.title}</h3>
        <p className="text-sm leading-relaxed text-ink2">{t.question}</p>
      </a>
    </li>
  );
}

export default function OwnersIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Trade', href: '/trade/' },
    { name: 'Running a company', href: PATH },
  ];
  const graph = buildGraph({
    path: PATH,
    pageType: 'CollectionPage',
    crumbs,
    primary: [
      {
        '@type': 'ItemList',
        '@id': `${abs(PATH)}#topics`,
        name: 'Running a pest control company',
        numberOfItems: OWNER_TOPICS.length,
        itemListElement: OWNER_TOPICS.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.title,
          url: abs(`/trade/owners/${t.slug}/`),
        })),
      },
    ],
  });

  // Any topic added later without a stage still gets listed, never dropped.
  const staged = new Set(OWNER_STAGES.flatMap((s) => s.topics));
  const unstaged = OWNER_TOPICS.filter((t) => !staged.has(t.slug));
  const checkedOn = [...new Set(OWNER_TOPICS.map((t) => t.verifiedOn))].sort();
  const startStates = STATES.filter((s) => START_COMPANY.some((r) => r.code === s.code));

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">Trade &middot; Running a company</p>
        <h1 className="display mb-4 max-w-[18ch]">Running the business</h1>
        <p className="lede mb-10 max-w-[60ch]">
          The parts of owning a pest control company nobody teaches on the route. Each one is
          sourced to the agency or rule that applies. For licences, insurance minimums and fees by
          state, start with{' '}
          <a href="/trade/start/" className="link">
            Starting a company
          </a>
          .
        </p>

        {OWNER_STAGES.map((stage) => (
          <section key={stage.id} aria-labelledby={`stage-${stage.id}`} className="mb-12">
            <h2 id={`stage-${stage.id}`} className="h2 mb-3">
              {stage.heading}
            </h2>
            <div className="prose-bulletin mb-5">
              <p>{stage.body}</p>
              <p className="!mb-0 text-sm">
                Sources:{' '}
                {stage.cites.map((c, i) => (
                  <span key={c.url}>
                    {i > 0 ? '; ' : null}
                    <a href={c.url} target="_blank" rel="noopener noreferrer">
                      {citeLabel(c.topic, c.url)}
                    </a>
                  </span>
                ))}
                .
              </p>
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {stage.topics.map((slug) => {
                const t = OWNER_TOPICS.find((o) => o.slug === slug);
                return t ? <TopicCard key={t.slug} t={t} /> : null;
              })}
            </ul>
          </section>
        ))}

        {unstaged.length ? (
          <section aria-labelledby="stage-more" className="mb-12">
            <h2 id="stage-more" className="h2 mb-5">
              More for owners
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {unstaged.map((t) => (
                <TopicCard key={t.slug} t={t} />
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="how-built" className="mb-12 max-w-[52rem]">
          <h2 id="how-built" className="h2 mb-3">
            How these guides are put together
          </h2>
          <div className="prose-bulletin">
            <p>
              Each guide was checked on {checkedOn.map((d) => formatVerified(d)).join(' and ')} against
              agency pages, the eCFR, statutes, court rulings and SEC filings, and lists every source
              at the bottom of the page. Two federal rules were still only proposals on that date: the
              Labor Department&rsquo;s independent contractor rule and OSHA&rsquo;s heat standard. The
              hiring and OSHA guides describe where things stood then, so check for a final rule
              before you lean on either.
            </p>
            <p>
              State dollar figures, such as licence insurance minimums, are kept on the state start
              pages rather than repeated here, so a state change gets fixed in one place. Those are
              written up for {startStates.map((s) => s.name).join(', ')} so far. If you are deciding
              whether ownership is for you at all, the{' '}
              <a href="/fields/ownership/">ownership field guide</a> covers what the job turns into.
            </p>
            <p>
              None of this is legal, tax or insurance advice. It is a plain-language summary of
              published rules, meant to get you to the right question before you pay someone to
              answer it.
            </p>
          </div>
        </section>

        <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[48ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Owners make up a big part of LTK.</span> Ask the
            ones who&rsquo;ve done it in the {site.discord.name}.
          </p>
          <DiscordButton>Ask owners in the Discord</DiscordButton>
        </div>
      </div>
    </>
  );
}
