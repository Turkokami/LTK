import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { SpeedRound } from '@/components/arena/SpeedRound';
import { ACE_MODULES, ACE_PATH, ALL_QUESTIONS } from '@/lib/content/ace';
import { FEEDBACK_PAUSE_MS, hitsInARowFor, streakRunScore, STREAK_SCORING } from '@/lib/content/arena-scoring';
import { ACHIEVEMENTS, XP } from '@/lib/agent/config';
import { MISSION_POOL } from '@/lib/agent/missions';
import { abs, ID, site } from '@/lib/site.config';

/**
 * Arena → Games → ACE Speed Round. Game 1, built on the ACE question bank so it doubles as
 * exam practice. Play-for-fun, no prize, so REGISTRY R-18 does not gate it.
 *
 * CONVERSION CONTRACT: primary action "Start the clock"; secondary "Post your score on Discord".
 *
 * The game is a client leaf, so everything a crawler or a first-time visitor needs is
 * server-rendered around it. Every number below is read from the code (question bank, XP
 * table, missions, achievements, lib/content/arena-scoring.ts), so it cannot drift from what
 * the game actually does.
 */

const PATH = '/arena/games/speed-round/';

export const metadata: Metadata = pageMeta({
  title: 'ACE Speed Round: a 60-second pest control quiz game',
  description:
    `Sixty seconds, as many ACE-style practice questions as you can answer. Build a streak, beat your best, then post your score in the ${site.discord.name}. Free to play.`,
  path: PATH,
});

const LEVEL_LABEL = { recall: 'recall', id: 'identification', applied: 'job-scenario' } as const;

export default function SpeedRoundPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Arena', href: '/arena/' },
    { name: 'ACE Speed Round', href: PATH },
  ];
  const graph = buildGraph({
    path: PATH,
    crumbs,
    primary: [
      {
        '@type': 'Game',
        '@id': `${abs(PATH)}#game`,
        name: 'ACE Speed Round',
        description:
          'A 60-second timed quiz on ACE exam material: insect biology, IPM, safety and the major structural pest groups.',
        publisher: { '@id': ID.organization },
        isAccessibleForFree: true,
      },
    ],
  });

  const questions = ACE_MODULES.flatMap((m) =>
    m.questions.map((q) => ({
      ...q,
      moduleN: m.n,
      moduleName: m.name,
      moduleSlug: m.slug,
    })),
  );

  // Facts about the bank, read from the data.
  const perModule = ACE_MODULES.map((m) => m.questions.length);
  const fewest = Math.min(...perModule);
  const most = Math.max(...perModule);
  const levelText = (['recall', 'id', 'applied'] as const)
    .map((l) => `${ALL_QUESTIONS.filter((q) => q.difficulty === l).length} ${LEVEL_LABEL[l]}`)
    .join(', ')
    .replace(/, ([^,]*)$/, ' and $1');
  const pause = FEEDBACK_PAUSE_MS['speed-round'];

  // Score targets that pay something, with the fewest right answers in a row that reach them.
  const mission = MISSION_POOL.find((m) => m.id === 'speed-1000');
  const demon = ACHIEVEMENTS.find((a) => a.id === 'speed-demon');
  const capScore = XP.gameCap * XP.gameScoreDivisor;
  const targets = [
    mission && { score: 1000, pays: `Weekly mission “${mission.title}”, worth ${mission.xp} XP in a week it comes up` },
    demon && { score: 1500, pays: `${demon.name} achievement` },
    { score: capScore, pays: `The most XP one round can pay (${XP.gameCap})` },
  ].filter(Boolean) as { score: number; pays: string }[];

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell max-w-[56rem] pb-8">
        <p className="eyebrow mb-3">Arena &middot; Game 1</p>
        <h1 className="display mb-4">ACE Speed Round</h1>
        <p className="lede mb-8">
          Sixty seconds on the clock. Every right answer is 100 points, and every answer in your
          streak adds 10 more. Miss one and the streak resets. It runs on the same questions as the{' '}
          <a href={ACE_PATH} className="link">
            ACE Prep
          </a>{' '}
          track, so every round is exam practice.
        </p>

        <SpeedRound
          questions={questions}
          modules={ACE_MODULES.map((m) => ({ n: m.n, name: m.name }))}
          discordInvite={site.discord.invite}
          acePath={ACE_PATH}
        />

        <section aria-labelledby="sr-how" className="mt-14 max-w-[68ch]">
          <h2 id="sr-how" className="h2 mb-4">
            How a round plays
          </h2>
          <p className="mb-3 text-ink2">
            Choose your questions before you start. Everything draws from all {questions.length} questions in the ACE
            practice bank. Or pick one of the {ACE_MODULES.length} study modules and drill a single subject, from insect
            biology to wood-destroying insects. Questions come up in random order with three options each. Tap an
            answer or press 1, 2 or 3 (A, B and C work too). Enter starts a round, and starts the next one.
          </p>
          <p className="mb-3 text-ink2">
            The clock never stops. A right answer moves on after {pause.hit} milliseconds. A miss holds for{' '}
            {pause.miss} milliseconds with the right option lit, so a guess costs you clock time on top of the streak.
            A single-module round can also end early. Each module has {fewest} to {most} questions, and once you have
            answered them all the round is over, whatever is left on the timer.
          </p>
          <p className="text-ink2">
            When time runs out you get your score, your accuracy and your best streak. Under that is every question
            you missed, with the right answer and a link to the study module it came from. That list is the useful
            part. Read it before you hit Run it again.
          </p>
        </section>

        <section aria-labelledby="sr-score" className="mt-12">
          <h2 id="sr-score" className="h2 mb-4">
            What a score takes
          </h2>
          <p className="mb-5 max-w-[68ch] text-ink2">
            The streak bonus is where the points are. The first right answer pays {STREAK_SCORING.base}; the tenth in a
            row pays {STREAK_SCORING.base + STREAK_SCORING.perStreak * 9}. Every finished round also adds your score
            divided by {XP.gameScoreDivisor} to your{' '}
            <a href="/arena/agent/" className="link">
              Agent file
            </a>
            , up to {XP.gameCap} XP, and counts toward any weekly mission to play Arena games.
          </p>
          <div className="overflow-x-auto rounded-[var(--radius)] border border-rule">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-stock2 text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Score
                  </th>
                  <th scope="col" className="px-4 py-3">
                    What it gets you
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Fewest right in a row
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-ink2">
                {targets.map((t) => {
                  const n = hitsInARowFor(t.score);
                  return (
                    <tr key={t.score}>
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">
                        {t.score.toLocaleString('en-US')}+
                      </th>
                      <td className="px-4 py-3">{t.pays}</td>
                      <td className="px-4 py-3">
                        {n} (scores {streakRunScore(n).toLocaleString('en-US')})
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-[68ch] text-sm text-ink3">
            A broken streak means you need more answers. Every right answer is worth at least {STREAK_SCORING.base}, so{' '}
            {Math.ceil(1000 / STREAK_SCORING.base)} right in any order always clears 1,000.
          </p>
        </section>

        <section aria-labelledby="sr-bank" className="mt-12">
          <h2 id="sr-bank" className="h2 mb-4">
            The question bank
          </h2>
          <p className="mb-5 max-w-[68ch] text-ink2">
            The questions are the ACE Prep practice bank, ported from the owner&rsquo;s ACE Prep app. Across the
            modules there are {levelText} questions. The practice test sorts them into Easy, Medium and Hard. The
            Speed Round mixes all of them, so one question can be a straight definition and the next a job you have to
            call.
          </p>
          <div className="overflow-x-auto rounded-[var(--radius)] border border-rule">
            <table className="w-full min-w-[30rem] text-left text-sm">
              <thead className="bg-stock2 text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Study module
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Questions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-ink2">
                {ACE_MODULES.map((m) => (
                  <tr key={m.slug}>
                    <th scope="row" className="px-4 py-3 font-normal">
                      <a href={`${ACE_PATH}${m.slug}/`} className="link">
                        {m.n}. {m.name}
                      </a>
                    </th>
                    <td className="px-4 py-3">{m.questions.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="sr-study" className="mt-12 max-w-[68ch]">
          <h2 id="sr-study" className="h2 mb-4">
            Using it to study for the ACE
          </h2>
          <p className="mb-3 text-ink2">
            Speed rewards quick recall. The exam rewards reading the whole question, so treat this game as a way to
            find weak spots rather than as the studying itself. Run a round on Everything and note which modules keep
            showing up in your missed list. Then run a single-module round on the worst one and read that
            module&rsquo;s study notes.
          </p>
          <p className="text-ink2">
            Once the module feels solid, sit a{' '}
            <a href={`${ACE_PATH}practice-test/`} className="link">
              practice exam
            </a>{' '}
            at exam pace. It has a Timed mode at one minute a question and a Pressure mode at thirty seconds. The{' '}
            <a href={`${ACE_PATH}flashcards/`} className="link">
              flashcards
            </a>{' '}
            and{' '}
            <a href={`${ACE_PATH}glossary/`} className="link">
              glossary
            </a>{' '}
            cover the terms that trip people up on recall questions.
          </p>
        </section>

        <section aria-labelledby="sr-board" className="mt-12 max-w-[68ch]">
          <h2 id="sr-board" className="h2 mb-4">
            Getting on the board
          </h2>
          <p className="text-ink2">
            Beat your best on this device and the game offers to post the score to the Speed Round board, which shows
            the top 20. It runs on the honour system, because your browser sends the score. The server still refuses
            anything over 60,000, the ceiling it sets for a 60-second round, and takes no more than 10 posts a minute
            from one network address. The XP is handled separately. Signed in with Discord, the server works out what
            each round pays, at most {XP.gameCap} XP, and counts it against a daily cap before it reaches the{' '}
            <a href="/arena/season/" className="link">
              season board
            </a>
            . The rules for every board are on the{' '}
            <a href="/arena/leaderboards/" className="link">
              leaderboards page
            </a>
            .
          </p>
        </section>

        <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[46ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Think you&rsquo;re the sharpest on your crew?</span> Post your
            score in the {site.discord.name} and call someone out. Rather work from pictures? Try the{' '}
            <a href="/arena/games/photo-id-sprint/" className="link">
              Photo ID Sprint
            </a>
            .
          </p>
          <DiscordButton>Post your score</DiscordButton>
        </div>
      </div>
    </>
  );
}
