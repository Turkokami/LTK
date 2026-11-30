import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { seasonBoard, DAILY_XP_CAP, IMPORT_XP_CAP, type BoardRow } from '@/lib/server/agent';
import { redisConfigured } from '@/lib/server/redis';
import { dayIn, MISSION_POOL } from '@/lib/agent/missions';
import { dailyXp } from '@/lib/agent/engine';
import { XP } from '@/lib/agent/config';
import { ARENA_GAME_RULES } from '@/lib/content/arena-scoring';
import { site } from '@/lib/site.config';

/**
 * /arena/season/ — the monthly seasons. Each calendar month (US Central) is a season: XP
 * earned that month by signed-in Agents. Past months are kept here as the hall of fame.
 * Names follow the leaderboard rule: Discord name only if the member switched it on.
 *
 * The boards come from Redis and are often short or empty, so the page explains itself in
 * server-rendered copy below them. Every limit quoted is read from lib/server/agent.ts and
 * lib/agent/*, never typed in, so the explanation cannot drift from what the server enforces.
 */

export const revalidate = 3600;

const PATH = '/arena/season/';
const FIRST_SEASON = '2026-10';
/** Rows kept per month: the `n` default in seasonBoard(), lib/server/agent.ts. */
const SEASON_ROWS = 10;
/** Worked example for the copy: a perfect month of Daily Drops in a 30-day month. */
const EXAMPLE_MONTH_DAYS = 30;

export const metadata: Metadata = pageMeta({
  title: 'Arena seasons: monthly XP leaderboards',
  description: `Every month is a new ${site.shortName} Arena season. Earn XP from the Daily Drop, games, missions and ACE exams; the top Agents of each month go in the hall of fame.`,
  path: PATH,
});

function monthsSince(first: string, now: string): string[] {
  const out: string[] = [];
  let [y, m] = first.split('-').map(Number) as [number, number];
  const [ny, nm] = now.split('-').map(Number) as [number, number];
  while (y < ny || (y === ny && m <= nm)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return out.reverse();
}

const label = (m: string) => new Date(`${m}-15T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const fmt = (n: number) => n.toLocaleString('en-US');

export default async function SeasonPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Arena', href: '/arena/' },
    { name: 'Seasons', href: PATH },
  ];
  const graph = buildGraph({ path: PATH, pageType: 'CollectionPage', crumbs });
  const months = monthsSince(FIRST_SEASON, dayIn(new Date()).slice(0, 7));
  const boards: { month: string; rows: BoardRow[] }[] = await Promise.all(
    months.map(async (month) => ({ month, rows: redisConfigured ? await seasonBoard(month).catch(() => []) : [] })),
  );

  // Worked numbers, computed from the same functions the server uses.
  const capDay = Math.ceil(XP.dailyStreakCap / XP.dailyStreakPerDay);
  const bestDrop = dailyXp([true, true], capDay);
  const perfectMonth = Array.from({ length: EXAMPLE_MONTH_DAYS }, (_, i) => dailyXp([true, true], i + 1)).reduce((a, b) => a + b, 0);
  const missionXp = MISSION_POOL.map((m) => m.xp);
  const examTop = Math.max(...Object.values(XP.examPerCorrect));
  const timerTop = Math.max(...Object.values(XP.examTimerMultiplier));

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">Arena &middot; Seasons</p>
        <h1 className="display mb-4 max-w-[18ch]">Seasons</h1>
        <p className="lede mb-6 max-w-[62ch]">
          Every calendar month is a new season. XP you earn that month from Daily Drops, games, weekly missions, ACE
          exams and field guides counts toward the season board. When the month ends, the top ten go in the hall of
          fame below and everyone starts the next season level.
        </p>
        <ul className="mb-10 grid max-w-[62rem] gap-3 text-sm text-ink2 md:grid-cols-3">
          <li className="card p-4">
            <span className="font-semibold text-ink">Sign in to compete.</span> Season boards count signed-in Agents only, so
            every point is priced and capped by the server.
          </li>
          <li className="card p-4">
            <span className="font-semibold text-ink">Your rank keeps.</span> Seasons reset the monthly board, never your
            Agent file, rank or achievements.
          </li>
          <li className="card p-4">
            <span className="font-semibold text-ink">Codenames by default.</span> Your Discord name shows only if you switch
            it on in your Agent file.
          </li>
        </ul>

        <div className="grid gap-6 lg:grid-cols-2">
          {boards.map((b, i) => (
            <section key={b.month} className="label-panel" aria-labelledby={`s-${b.month}`}>
              <div className="label-bar">
                <span id={`s-${b.month}`}>
                  Season {months.length - i} &middot; {label(b.month)}
                </span>
                <span>{i === 0 ? 'In progress' : 'Final'}</span>
              </div>
              {b.rows.length ? (
                <ol className="divide-y divide-rule py-1 pl-[1.35rem] pr-5">
                  {b.rows.map((r, k) => (
                    <li key={`${r.name}-${k}`} className="flex items-center gap-3 py-2">
                      <span className="mono w-6 text-right text-ink3">{k + 1}</span>
                      {r.avatar ? (
                        <img src={r.avatar} alt="" width={24} height={24} className="h-6 w-6 rounded-full" />
                      ) : (
                        <span aria-hidden="true" className="h-6 w-6 rounded-full bg-stock2" />
                      )}
                      <span className="min-w-0 flex-1 truncate text-ink">
                        {k === 0 && i > 0 ? '🏆 ' : ''}
                        {r.name}
                        <span className="mono ml-2 text-ink3">{r.rank}</span>
                      </span>
                      <span className="mono text-ink">{r.value.toLocaleString('en-US')} XP</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="py-4 pl-[1.35rem] pr-5 text-sm text-ink2">
                  {i === 0
                    ? 'Nobody on the board yet this month. Sign in with Discord on your Agent file and take the top spot.'
                    : 'No signed-in Agents that month.'}
                </p>
              )}
            </section>
          ))}
        </div>

        <section aria-labelledby="season-how" className="mt-14 max-w-[68ch]">
          <h2 id="season-how" className="h2 mb-4">
            How a season works
          </h2>
          <p className="mb-3 text-ink2">
            A season runs for one calendar month on US Central time, the same clock as the Daily Drop, so it turns over
            at midnight Central on the 1st. The board adds up the XP paid to each signed-in account during that month
            and nothing from before it. Season 1 was {label(FIRST_SEASON)}.
          </p>
          <p className="text-ink2">
            Each board keeps the top {SEASON_ROWS}. The current month is marked in progress; past months are final and
            stay on this page as the hall of fame. The name beside each score carries that Agent&rsquo;s overall rank,
            which comes from total XP, not from the season. This page refreshes once an hour. The live board for the
            current month is on the{' '}
            <a href="/arena/leaderboards/" className="link">
              leaderboards page
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="season-counts" className="mt-12 max-w-[68ch]">
          <h2 id="season-counts" className="h2 mb-4">
            What counts toward a season
          </h2>
          <p className="mb-4 text-ink2">
            Anything that pays XP to a signed-in account counts in the month it was paid. In practice it comes from five
            places:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-5 text-ink2">
            <li>
              The{' '}
              <a href="/arena/daily/" className="link">
                Daily Drop
              </a>
              , worth up to {bestDrop} XP a day once your streak is {capDay} days long.
            </li>
            <li>
              Arena games:{' '}
              {ARENA_GAME_RULES.map((g, i) => (
                <span key={g.game}>
                  {i > 0 ? (i === ARENA_GAME_RULES.length - 1 ? ' and ' : ', ') : null}
                  <a href={g.href} className="link">
                    {g.name}
                  </a>
                </span>
              ))}
              . A round pays your score divided by {XP.gameScoreDivisor}, up to {XP.gameCap}.
            </li>
            <li>
              <a href="/academy/ace/practice-test/" className="link">
                ACE practice exams
              </a>
              , paid per right answer by difficulty, with more for the Timed and Pressure modes.
            </li>
            <li>
              Reading and listening:{' '}
              <a href="/fields/" className="link">
                field guides
              </a>{' '}
              read to the end, ACE slide decks, glossary cards, state licensing pages and podcast episodes. Gear votes
              count here too.
            </li>
            <li>
              Weekly missions, three a week, paying {Math.min(...missionXp)} to {Math.max(...missionXp)} XP each on top of
              whatever earned them.
            </li>
          </ul>
          <p className="text-ink2">
            For scale: a perfect Daily Drop on every day of a {EXAMPLE_MONTH_DAYS}-day month, starting from no streak,
            pays {fmt(perfectMonth)} XP. The full XP table and the rank ladder are on your{' '}
            <a href="/arena/agent/" className="link">
              Agent file
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="season-fair" className="mt-12 max-w-[68ch]">
          <h2 id="season-fair" className="h2 mb-4">
            The limits that keep it fair
          </h2>
          <p className="mb-3 text-ink2">
            Game boards run on the honour system. The season board is held tighter: your browser reports what happened,
            and the server decides what it is worth, inside fixed limits. A game round can never pay more than{' '}
            {XP.gameCap}. An exam
            can never pay more than {examTop} XP a right answer, times {timerTop} on the fastest timer. The server grades
            your Daily Drop again from your picks, and you get one a day.
          </p>
          <p className="mb-3 text-ink2">
            Games, exams, reading and votes share a cap of {fmt(DAILY_XP_CAP)} XP per account per day, Central time. The Daily
            Drop always pays in full but uses up part of that allowance. Mission bonuses are paid on top. Reading,
            listening and voting pay once per item, ever: finishing the same field guide twice, or opening a state page
            again, adds nothing.
          </p>
          <p className="text-ink2">
            The first time you sign in, the progress already in that browser carries over to your account, up to{' '}
            {fmt(IMPORT_XP_CAP)} XP, and lands in that month&rsquo;s season. After that, only the server&rsquo;s record
            counts. Nothing on a season board is tied to a prize.
          </p>
        </section>

        <p className="mt-10 text-sm">
          <a href="/arena/agent/" className="link">
            Your Agent file
          </a>{' '}
          &middot;{' '}
          <a href="/arena/leaderboards/" className="link">
            All leaderboards
          </a>
        </p>
        <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[46ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Season winners get called out</span> in the Discord at the end of every
            month.
          </p>
          <DiscordButton>Join the Discord</DiscordButton>
        </div>
      </div>
    </>
  );
}
