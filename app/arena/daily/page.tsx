import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { DailyDrop } from '@/components/agent/DailyDrop';
import { dailyDrop } from '@/lib/agent/daily';
import { dailyXp } from '@/lib/agent/engine';
import { ACHIEVEMENTS, DAILY_EPOCH, XP } from '@/lib/agent/config';
import { MISSION_POOL } from '@/lib/agent/missions';
import { ID_GROUPS, ID_PHOTOS } from '@/lib/content/id-photos';
import { PEST_ID_PATH } from '@/lib/content/pest-library';
import { ACE_MODULES, ACE_PATH, ALL_QUESTIONS } from '@/lib/content/ace';
import { site } from '@/lib/site.config';

/**
 * /arena/daily/ — the Daily Drop. Rendered on the server for today's date (US Central) and
 * re-rendered every 10 minutes, so everyone gets the same drop and only today's items ship.
 *
 * The drop itself is a client leaf that shows nothing until it knows whether this browser has
 * already played (so it never flashes the answers). Everything a crawler or first-time visitor
 * needs is therefore server-rendered around it, and every number is read from the code:
 * lib/agent/daily.ts (the pools), lib/agent/engine.ts (XP), config.ts and missions.ts.
 */

export const revalidate = 600;

const PATH = '/arena/daily/';
/** Rows on today's Daily Drop board: the `n` default in board(), lib/server/agent.ts. */
const TODAY_BOARD_ROWS = 15;
const DAILY_ACHIEVEMENTS = ['first-drop', 'streak-3', 'streak-7', 'streak-30', 'night-shift'];

export const metadata: Metadata = pageMeta({
  title: 'Daily Drop: one pest photo, one ACE question',
  description: `A new pest ID photo and ACE exam question every day. Two minutes, keep your streak alive, then post your result in the ${site.discord.name}. Free, no sign-up.`,
  path: PATH,
});

export default function DailyPage() {
  const drop = dailyDrop();
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Arena', href: '/arena/' },
    { name: 'Daily Drop', href: PATH },
  ];
  const graph = buildGraph({ path: PATH, crumbs });

  // The pools the drop draws from (lib/agent/daily.ts): every ID photo, and every ACE question
  // except straight recall.
  const questionPool = ALL_QUESTIONS.filter((q) => q.difficulty !== 'recall').length;
  const capDay = Math.ceil(XP.dailyStreakCap / XP.dailyStreakPerDay);
  const bestDay = dailyXp([true, true], capDay);
  const firstDrop = new Date(`${DAILY_EPOCH}T12:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const achievements = DAILY_ACHIEVEMENTS.map((id) => ACHIEVEMENTS.find((a) => a.id === id)).filter(
    (a): a is (typeof ACHIEVEMENTS)[number] => Boolean(a),
  );
  const missions = MISSION_POOL.filter((m) => m.lane === 'daily');

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell max-w-[52rem] pb-8">
        <p className="eyebrow mb-3">Arena &middot; Daily Drop #{drop.number}</p>
        <h1 className="display mb-4">Daily Drop</h1>
        <p className="lede mb-8 max-w-[58ch]">
          One photo from a real job, one ACE question. Same drop for every Agent, new one every day
          at midnight Central. Keep the streak going and post your result in the{' '}
          {site.discord.name}.
        </p>

        <DailyDrop drop={drop} discordInvite={site.discord.invite} siteUrl={site.url} />

        <section aria-labelledby="dd-how" className="mt-12 max-w-[68ch]">
          <h2 id="dd-how" className="h2 mb-4">
            How the drop works
          </h2>
          <ol className="mb-4 list-decimal space-y-3 pl-5 text-ink2">
            <li>
              <span className="font-semibold text-ink">Name the pest group.</span> The photo comes from the same pool of{' '}
              {ID_PHOTOS.length} member job photos as the{' '}
              <a href="/arena/games/photo-id-sprint/" className="link">
                Photo ID Sprint
              </a>
              , sorted into {ID_GROUPS.length} pest groups. You get four choices, and the photo&rsquo;s caption shows once you
              pick.
            </li>
            <li>
              <span className="font-semibold text-ink">Answer one ACE question.</span> It comes from the ACE practice
              bank, but never a straight-recall one: only the {questionPool} identification and job-scenario questions
              out of {ALL_QUESTIONS.length} are in the drop. The explanation shows as soon as you answer.
            </li>
          </ol>
          <p className="mb-3 text-ink2">
            You get one go a day. After that the page shows your result, both answers and a share line until the next
            drop, at midnight US Central time. The pick comes from the date, not a dice roll per visitor, which is why
            the whole crew gets the same photo and question and can argue about it in the Discord. Both pools are
            worked through in a fixed shuffled order, so at today&rsquo;s sizes a photo won&rsquo;t come round again
            for {ID_PHOTOS.length} days, or a question for {questionPool}. Drop #1 went out on {firstDrop}.
          </p>
        </section>

        <section aria-labelledby="dd-xp" className="mt-12 max-w-[68ch]">
          <h2 id="dd-xp" className="h2 mb-4">
            XP and streaks
          </h2>
          <div className="mb-4 overflow-x-auto rounded-[var(--radius)] border border-rule">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="bg-stock2 text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    For
                  </th>
                  <th scope="col" className="px-4 py-3">
                    XP
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-ink2">
                <tr>
                  <th scope="row" className="px-4 py-3 font-normal">
                    Finishing the drop, right or wrong
                  </th>
                  <td className="px-4 py-3">{XP.dailyComplete}</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-normal">
                    Each right answer (two a day)
                  </th>
                  <td className="px-4 py-3">{XP.dailyCorrect}</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-normal">
                    Streak bonus, per day in the streak
                  </th>
                  <td className="px-4 py-3">
                    {XP.dailyStreakPerDay}, up to {XP.dailyStreakCap} from day {capDay}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    Best possible day
                  </th>
                  <td className="px-4 py-3 font-semibold text-ink">{bestDay}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-ink2">
            A streak counts calendar days in US Central time. Play on consecutive days and it grows by one. Skip a day
            and your next drop starts it again at one, so the bonus drops back to {XP.dailyStreakPerDay}. Getting an
            answer wrong never breaks a streak; only missing a day does. The live streak board only lists streaks that
            were played today or yesterday.
          </p>
        </section>

        <section aria-labelledby="dd-extra" className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h2 id="dd-extra" className="h3 mb-3">
              Achievements from the drop
            </h2>
            <ul className="space-y-2 text-sm text-ink2">
              {achievements.map((a) => (
                <li key={a.id}>
                  <span className="font-semibold text-ink">{a.name}.</span> {a.how}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink3">Night Shift goes by the clock on your own device.</p>
          </div>
          <div>
            <h2 className="h3 mb-3">Weekly missions it feeds</h2>
            <ul className="space-y-2 text-sm text-ink2">
              {missions.map((m) => (
                <li key={m.id}>
                  <span className="font-semibold text-ink">{m.title}:</span> {m.xp} XP
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink3">
              One of these is the daily mission each week, alongside a study and a game mission. Missions reset at
              midnight Central every Monday.
            </p>
          </div>
        </section>

        <section aria-labelledby="dd-board" className="mt-12 max-w-[68ch]">
          <h2 id="dd-board" className="h2 mb-4">
            Today&rsquo;s board
          </h2>
          <p className="text-ink2">
            Without signing in, your results and streak stay in this browser. Sign in with Discord on your{' '}
            <a href="/arena/agent/" className="link">
              Agent file
            </a>{' '}
            and your picks go to the server, which grades them again before anything reaches a board. Today&rsquo;s
            board ranks signed-in Agents by right answers, with the longer streak ahead on a tie, and shows the top{' '}
            {TODAY_BOARD_ROWS}. You appear under a codename unless you switch your Discord name on. Drop XP also counts
            toward this month&rsquo;s{' '}
            <a href="/arena/season/" className="link">
              season
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="dd-study" className="mt-12 max-w-[68ch]">
          <h2 id="dd-study" className="h2 mb-4">
            When you miss one
          </h2>
          <p className="mb-3 text-ink2">
            A miss is the drop doing its job. If the photo beat you, open that group in the{' '}
            <a href={PEST_ID_PATH} className="link">
              Pest ID library
            </a>{' '}
            and look through the other member photos sorted under it. If the question beat you, the result screen names
            its module. Every one of the {ACE_MODULES.length}{' '}
            <a href={ACE_PATH} className="link">
              ACE study modules
            </a>{' '}
            has study notes and its own set of practice questions.
          </p>
          <p className="text-ink2">
            Two questions a day won&rsquo;t carry anyone through the exam on their own. For more reps, run the{' '}
            <a href="/arena/games/speed-round/" className="link">
              ACE Speed Round
            </a>{' '}
            or sit a{' '}
            <a href={`${ACE_PATH}practice-test/`} className="link">
              practice exam
            </a>
            .
          </p>
        </section>

        <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[46ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Everyone gets the same drop.</span> Post your result in the{' '}
            {site.discord.name} and see who called it.
          </p>
          <DiscordButton>Post your result</DiscordButton>
        </div>
      </div>
    </>
  );
}
