import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { Leaderboard } from '@/components/arena/Leaderboard';
import { AgentBoards } from '@/components/agent/AgentBoards';
import { ARENA_GAME_RULES } from '@/lib/content/arena-scoring';
import { XP } from '@/lib/agent/config';
import { site } from '@/lib/site.config';

/**
 * /arena/leaderboards/ — every Arena board on one page. Honour system: scores are
 * self-reported and capped (app/api/leaderboard/route.ts). Names are whatever a player types
 * for themselves, which is self-identification — the only way a member name appears on this
 * site (owner questionnaire, 2026-09-29). Play-for-fun, no prizes (REGISTRY R-18).
 * No state boards: the Arena doesn't ask where anyone lives, and shouldn't.
 *
 * The boards themselves are client leaves that render after the API answers, so the
 * explanation below them is server-rendered: it is what a crawler and a first-time visitor see.
 */

const PATH = '/arena/leaderboards/';

export const metadata: Metadata = pageMeta({
  title: 'Arena leaderboards: game scores, streaks and XP',
  description: `Top 20 scores in four ${site.shortName} Arena games, plus season XP, Daily Drop streaks and all-time boards for Agents signed in with Discord. Play for fun, no prizes.`,
  path: PATH,
});

export default function LeaderboardsPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Arena', href: '/arena/' },
    { name: 'Leaderboards', href: PATH },
  ];
  const graph = buildGraph({ path: PATH, crumbs });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">Arena &middot; Leaderboards</p>
        <h1 className="display mb-4 max-w-[16ch]">Who&rsquo;s on top</h1>
        <p className="lede mb-4 max-w-[60ch]">
          Two kinds of board live here. Game boards keep the best score per device in each Arena
          game, top 20. Agent boards rank players signed in with Discord on XP, streaks and
          today&rsquo;s Daily Drop. Finish a round to get on either.
        </p>

        {/* Agent XP, streaks and the Daily Drop: signed-in Discord accounts, graded on the server. */}
        <div className="mb-8 mt-8">
          <AgentBoards />
        </div>

        <div className="grid gap-x-8 lg:grid-cols-2">
          {ARENA_GAME_RULES.map((g) => (
            <div key={g.game}>
              <Leaderboard
                game={g.game}
                title={g.name}
                offline={
                  <div className="card mt-8 p-5">
                    <p className="h3 mb-2">{g.name}</p>
                    <p className="text-sm text-ink2">
                      The board isn&rsquo;t switched on yet. Your personal best still saves in your
                      browser.
                    </p>
                  </div>
                }
              />
              <a href={g.href} className="btn btn--ghost mt-4">
                Play {g.name}
              </a>
            </div>
          ))}
        </div>

        <section aria-labelledby="how-boards-work" className="mt-14 max-w-[68ch]">
          <h2 id="how-boards-work" className="h2 mb-4">
            How the boards work
          </h2>

          <h3 className="h3 mb-2">Game boards run on the honour system</h3>
          <p className="mb-3 text-ink2">
            When a round beats your personal best, the game offers to post it. You type the name
            that shows: 2 to 20 letters, numbers, spaces, dots, dashes or underscores. The box
            suggests your Discord handle so the crew knows who to call out. Each board keeps one
            best score per device and shows the top 20.
          </p>
          <p className="mb-8 text-ink2">
            Your browser sends the score, so nobody can prove it. The server rejects anything above
            what a game can pay out, slows down rapid posting and filters names, and moderators can
            pull an entry. Past that it&rsquo;s on your honour, which is why every game board says
            so in its header.
          </p>

          <h3 className="h3 mb-2">Agent boards are graded on the server</h3>
          <p className="mb-8 text-ink2">
            Sign in with Discord on your{' '}
            <a href="/arena/agent/" className="link">
              Agent file
            </a>{' '}
            and the server keeps your XP. It works out what each Daily Drop, exam and game is
            worth, and it caps how much XP one account can earn in a day. There are four boards:
            this month&rsquo;s{' '}
            <a href="/arena/season/" className="link">
              season
            </a>
            , today&rsquo;s{' '}
            <a href="/arena/daily/" className="link">
              Daily Drop
            </a>
            , live Daily Drop streaks and all-time XP. You show up under a codename unless you
            switch your Discord name on.
          </p>
        </section>

        <section aria-labelledby="scoring" className="mb-12 max-w-[68rem]">
          <h2 id="scoring" className="h2 mb-2">
            How each game scores
          </h2>
          <p className="mb-5 max-w-[68ch] text-ink2">
            Speed and streaks pay. Every round also feeds your Agent file: your score divided by{' '}
            {XP.gameScoreDivisor}, up to {XP.gameCap} XP a round.
          </p>
          <div className="overflow-x-auto rounded-[var(--radius)] border border-rule">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-stock2 text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Game
                  </th>
                  <th scope="col" className="px-4 py-3">
                    One round
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Points
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-ink2">
                {ARENA_GAME_RULES.map((g) => (
                  <tr key={g.game}>
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">
                      <a href={g.href} className="link">
                        {g.name}
                      </a>
                    </th>
                    <td className="px-4 py-3">{g.round}</td>
                    <td className="px-4 py-3">{g.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="no-state-boards" className="max-w-[68ch]">
          <h2 id="no-state-boards" className="h2 mb-3">
            No state boards, no prizes
          </h2>
          <p className="mb-3 text-ink2">
            The Arena never asks where you live or who you work for, so there are no state or
            company rankings. A name on a board is one the player chose.
          </p>
          <p className="text-ink2">
            Nothing on these boards is tied to a prize. It&rsquo;s bragging rights. When a month
            ends, the top ten signed-in Agents go into the{' '}
            <a href="/arena/season/" className="link">
              season hall of fame
            </a>
            . Matches with real brackets are a separate thing, listed on the{' '}
            <a href="/arena/tournaments/" className="link">
              tournaments page
            </a>
            .
          </p>
        </section>

        <div className="card mt-12 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[48ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Want a real match?</span> The championship runs
            in the {site.discord.name} on a different game each time.
          </p>
          <DiscordButton>Join the Discord</DiscordButton>
        </div>
      </div>
    </>
  );
}
