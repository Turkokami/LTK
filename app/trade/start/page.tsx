import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { StateGrid } from '@/components/site/StateGrid';
import { DiscordButton } from '@/components/community/Discord';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { CommunityGuide } from '@/components/community/CommunityGuide';
import { STATES } from '@/lib/content/states';
import { START_COMPANY, START_VERIFIED_ON } from '@/lib/content/start-company';
import { START_HUB_QUICK_ANSWER, START_HUB_ROWS, START_HUB_SECTIONS } from '@/lib/content/trade-start-hub';
import { EDITOR } from '@/lib/content/editorial';
import { abs, site } from '@/lib/site.config';

/**
 * /trade/start/ — index for the starting-a-company geo layer. Researched states only.
 * Hub copy (comparison table, sections) lives in lib/content/trade-start-hub.ts and restates
 * lib/content/start-company.ts; each table row links the agency source that record cites first.
 */

const PATH = '/trade/start/';

export const metadata: Metadata = pageMeta({
  title: 'How to start a pest control company, by state',
  description:
    'The business licence, qualifying applicator, insurance minimums and fees to open a pest control company, state by state, each sourced to the state agency.',
  path: PATH,
});

export default function StartIndexPage() {
  const done = STATES.filter((s) => START_COMPANY.some((r) => r.code === s.code));
  const pending = STATES.filter((s) => !done.includes(s));
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Trade', href: '/trade/' },
    { name: 'Starting a company', href: PATH },
  ];
  const graph = buildGraph({
    path: PATH,
    pageType: 'CollectionPage',
    crumbs,
    primary: [
      {
        '@type': 'ItemList',
        '@id': `${abs(PATH)}#states`,
        name: 'Starting a pest control company by state',
        numberOfItems: done.length,
        itemListElement: done.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `Start a pest control company in ${s.name}`,
          url: abs(`/trade/start/${s.slug}/`),
        })),
      },
    ],
  });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-8">
        <p className="eyebrow mb-3">Trade &middot; Starting a company</p>
        <h1 className="display mb-4 max-w-[20ch]">Going out on your own</h1>
        <p className="lede mb-8 max-w-[60ch]">
          In every state researched so far, the company gets licensed in its own right, not just
          the tech. You&rsquo;ll need a business licence, a qualified applicator or operator on the
          paperwork, and proof of insurance. The minimums and the experience rules are what change
          from state to state.
        </p>

        <div className="max-w-[68ch]">
          <QuickAnswer
            question={START_HUB_QUICK_ANSWER.question}
            answer={START_HUB_QUICK_ANSWER.answer}
            fact={START_HUB_QUICK_ANSWER.fact}
            verifiedOn={START_VERIFIED_ON}
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <h2 className="h2 mb-2 mt-12">The five states side by side</h2>
        <p className="mb-5 max-w-[68ch] text-ink2">
          The short version of each state&rsquo;s rules for the company itself. Each regulator links
          to the agency page the figures come from, and each state links to its full guide.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[52rem] border border-ink bg-paper text-sm">
            <caption className="sr-only">
              Company licence, fee, qualifying person and minimum insurance for starting a pest
              control company in five states
            </caption>
            <thead>
              <tr className="bg-ink text-stock">
                <th scope="col" className="mono px-3 py-2 text-left uppercase">State</th>
                <th scope="col" className="mono px-3 py-2 text-left uppercase">Regulator and licence</th>
                <th scope="col" className="mono px-3 py-2 text-left uppercase">Company fee</th>
                <th scope="col" className="mono px-3 py-2 text-left uppercase">Who has to qualify</th>
                <th scope="col" className="mono px-3 py-2 text-left uppercase">Insurance floor</th>
              </tr>
            </thead>
            <tbody>
              {START_HUB_ROWS.map((r) => {
                const st = STATES.find((s) => s.code === r.code);
                const src = START_COMPANY.find((c) => c.code === r.code)?.citations[0];
                if (!st) return null;
                return (
                  <tr key={r.code} className="rule-t align-top">
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      <a href={`/trade/start/${st.slug}/`} className="link">
                        {st.name}
                      </a>
                    </th>
                    <td className="px-3 py-2">
                      {src ? (
                        <a href={src.url} target="_blank" rel="noopener noreferrer" className="link">
                          {r.licence}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        r.licence
                      )}
                    </td>
                    <td className="px-3 py-2">{r.fee}</td>
                    <td className="px-3 py-2 text-ink2">{r.qualifier}</td>
                    <td className="px-3 py-2 text-ink2">{r.insurance}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <CommunityGuide sections={START_HUB_SECTIONS} idPrefix="start-hub" className="max-w-[68ch]" />

        <h2 className="h2 mb-5 mt-14">State guides</h2>
        <StateGrid states={done} hrefFor={(s) => `/trade/start/${s.slug}/`} verifiedLabel="Sourced" />

        <h2 className="h2 mb-2 mt-14">Not written up yet</h2>
        <p className="mb-5 max-w-[62ch] text-ink2">
          We add a state once every fee and insurance figure is checked against its regulator. Until
          yours is here, ask in the {site.discord.name}, where owners and managers compare notes on
          pricing, hiring and the rest of the business side.
        </p>
        <ul className="mb-6 flex flex-wrap gap-2">
          {pending.map((s) => (
            <li key={s.code} className="mono rounded-full border border-ruleStrong px-2.5 py-1 text-ink3">
              {s.name}
            </li>
          ))}
        </ul>
        <DiscordButton variant="ghost">Ask about your state</DiscordButton>
      </div>
    </>
  );
}
