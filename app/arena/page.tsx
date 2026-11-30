import type { Metadata } from 'next';
import { Missions } from '@/components/agent/Missions';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { getHub } from '@/lib/content/hubs';
import { HubSpokes } from '@/components/site/HubSpokes';
import { DiscordButton } from '@/components/community/Discord';
import { ACE_PATH, ALL_QUESTIONS } from '@/lib/content/ace';
import { PEST_ID_PATH } from '@/lib/content/pest-library';
import { EVENTS } from '@/lib/content/events-feed';
import { RANKS, XP } from '@/lib/agent/config';
import { site } from '@/lib/site.config';

const HUB = getHub('arena');

/** The first dated event on the record, so the archive line never drifts from the data. */
const FIRST_EVENT = [...EVENTS].filter((e) => e.startDate).sort((a, b) => a.startDate!.localeCompare(b.startDate!))[0];
const TOP_RANK = RANKS[RANKS.length - 1]!;
const monthYear = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const metadata: Metadata = pageMeta({
  title: 'Competition and leaderboards',
  description:
    'Identification speed runs, inspection challenges and the Licensed to Kill championship. Competition built to sharpen the skills the job actually needs.',
  path: HUB.path,
});

export default function Page() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: HUB.eyebrow, href: HUB.path },
  ];
  const graph = buildGraph({ path: HUB.path, pageType: 'CollectionPage', crumbs });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell pb-16">
        <p className="eyebrow mb-3">{HUB.eyebrow}</p>
        <h1 className="display mb-5 max-w-[18ch]">{HUB.title}</h1>
        {/* Page-specific lede: the shared hub blurb names features the Arena doesn't have yet. */}
        <p className="lede mb-10 max-w-[62ch]">
          Four short games built on the work itself, a two-minute drop every day, and tournaments in
          the {site.discord.name}. Every game is free, needs no sign-up and shows you the right
          answer when you miss.
        </p>

        {/* The daily habit and the profile it feeds. */}
        <div className="mb-12 grid gap-4 md:grid-cols-[2fr_1fr]">
          <a href="/arena/daily/" className="discord-band group block">
            <div className="flex h-full flex-col justify-between gap-4 p-6 sm:p-8">
              <div>
                <p className="eyebrow mb-2">New every day &middot; 2 minutes</p>
                <p className="h2 mb-2 group-hover:text-blood">Daily Drop</p>
                <p className="max-w-[56ch] text-ink2">
                  One photo from a real job, one ACE question. Same drop for everyone. Keep your streak
                  alive and post your result in the Discord.
                </p>
              </div>
              <span className="btn btn--lg self-start">Play today&rsquo;s drop</span>
            </div>
          </a>
          <a href="/arena/agent/" className="card group flex flex-col justify-between gap-4 p-6">
            <span>
              <span className="eyebrow mb-1 block">Your Agent file</span>
              <span className="h3 block group-hover:text-blood">Recruit to Licensed to Kill</span>
              <span className="mt-1 block text-sm text-ink2">
                Every exam, game, guide and drop earns XP. Rank up and collect achievements.
              </span>
            </span>
            <span className="btn btn--ghost self-start">See your rank</span>
          </a>
        </div>

        <div className="mb-12">
          <Missions />
        </div>

        {/* Featured: the first playable game. */}
        <a href="/arena/games/speed-round/" className="discord-band group mb-12 block">
          <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow mb-2">Now playing &middot; Game 1</p>
              <p className="h2 mb-2 group-hover:text-blood">ACE Speed Round</p>
              <p className="max-w-[60ch] text-ink2">
                Sixty seconds, {ALL_QUESTIONS.length} ACE-style practice questions, one streak. Beat your best,
                then post your score in the Discord and call out your crew.
              </p>
            </div>
            <span className="btn btn--lg">Play now</span>
          </div>
        </a>

        <a href="/arena/games/photo-id-sprint/" className="card group mb-12 flex flex-wrap items-center justify-between gap-4 p-6">
          <span>
            <span className="eyebrow mb-1">Game 2</span>
            <span className="h2 block group-hover:text-blood">Photo ID Sprint</span>
            <span className="mt-1 block max-w-[60ch] text-ink2">Real job photos from the crew. Name the pest group before the clock runs out.</span>
          </span>
          <span className="btn btn--ghost btn--lg">Play</span>
        </a>

        <div className="mb-12 grid gap-4 md:grid-cols-2">
          <a href="/arena/games/inspection-hunt/" className="card group flex flex-col justify-between gap-3 p-6">
            <span>
              <span className="eyebrow mb-1 block">Game 3 &middot; New</span>
              <span className="h2 block group-hover:text-blood">Inspection Hunt</span>
              <span className="mt-1 block text-ink2">Six pest problems hidden on a house. Find them in 75 seconds.</span>
            </span>
            <span className="btn btn--ghost self-start">Inspect</span>
          </a>
          <a href="/arena/games/lookalike-showdown/" className="card group flex flex-col justify-between gap-3 p-6">
            <span>
              <span className="eyebrow mb-1 block">Game 4 &middot; New</span>
              <span className="h2 block group-hover:text-blood">Lookalike Showdown</span>
              <span className="mt-1 block text-ink2">Termite swarmer or flying ant? One clue, two lookalikes, ten seconds.</span>
            </span>
            <span className="btn btn--ghost self-start">Play</span>
          </a>
        </div>

        <section aria-labelledby="arena-how" className="mb-12">
          <h2 id="arena-how" className="h2 mb-5">
            How the Arena works
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            <li className="card p-5">
              <h3 className="h3 mb-2">Every round teaches something</h3>
              <p className="text-sm leading-relaxed text-ink2">
                Inspection Hunt gives you the pest risk and the fix for each spot you tap. Lookalike
                Showdown shows why the right pick is right, and the Speed Round lists what you missed
                when the clock runs out. The Photo ID Sprint photos come from members&rsquo; routes,
                sorted into pest groups by a person rather than by software.
              </p>
            </li>
            <li className="card p-5">
              <h3 className="h3 mb-2">XP and ranks</h3>
              <p className="text-sm leading-relaxed text-ink2">
                Each round pays XP into your{' '}
                <a href="/arena/agent/" className="link">
                  Agent file
                </a>
                . A game pays its score divided by {XP.gameScoreDivisor}, up to {XP.gameCap} XP. The
                Daily Drop pays {XP.dailyComplete} for finishing, {XP.dailyCorrect} for each right
                answer and a bonus for your streak. Ranks climb from {RANKS[0]!.name} to{' '}
                {TOP_RANK.name} at {TOP_RANK.minXp.toLocaleString('en-US')} XP.
              </p>
            </li>
            <li className="card p-5">
              <h3 className="h3 mb-2">Missions and seasons</h3>
              <p className="text-sm leading-relaxed text-ink2">
                Everyone gets the same three missions each week: one Daily Drop goal, one study goal
                and one game goal. They reset at midnight Monday, US Central time. Each calendar month
                is also a{' '}
                <a href="/arena/season/" className="link">
                  season
                </a>
                , and its top ten signed-in Agents go into the hall of fame.
              </p>
            </li>
            <li className="card p-5">
              <h3 className="h3 mb-2">Signed in or not</h3>
              <p className="text-sm leading-relaxed text-ink2">
                Play without an account and your progress saves in this browser. Sign in with Discord
                and the server keeps your file, checks every award and puts you on the season, streak
                and all-time boards. You appear under a codename unless you switch your Discord name
                on.
              </p>
            </li>
          </ul>
        </section>

        <section aria-labelledby="arena-who" className="mb-12 max-w-[68ch]">
          <h2 id="arena-who" className="h2 mb-3">
            Who it&rsquo;s for
          </h2>
          <p className="mb-3 text-ink2">
            Anyone in the trade who wants a few reps between stops. If you&rsquo;re working toward
            the ACE, the Speed Round draws from the same {ALL_QUESTIONS.length}-question bank as the{' '}
            <a href={`${ACE_PATH}practice-test/`} className="link">
              ACE practice test
            </a>
            , so a one-minute round at lunch is real review.
          </p>
          <p className="text-ink2">
            Newer techs get the most out of the Photo ID Sprint and Lookalike Showdown: both train
            you to name what you&rsquo;re looking at before you reach for the sprayer, and the{' '}
            <a href={PEST_ID_PATH} className="link">
              pest ID library
            </a>{' '}
            holds the photos to study between rounds. Veterans can skip the theory and go after the
            top of the board.
          </p>
        </section>

        <section aria-labelledby="arena-tournaments" className="mb-12 max-w-[68ch]">
          <h2 id="arena-tournaments" className="h2 mb-3">
            Tournaments and the championship
          </h2>
          <p className="mb-3 text-ink2">
            The bigger matches happen in the {site.discord.name}. Tournaments run on a different
            game each time, and the {site.championship.name} carries the crew&rsquo;s name.
            {FIRST_EVENT ? (
              <>
                {' '}
                The{' '}
                <a href="/arena/tournaments/" className="link">
                  tournament archive
                </a>{' '}
                lists {EVENTS.length} events since the{' '}
                <a href={`/arena/tournaments/${FIRST_EVENT.id}/`} className="link">
                  {FIRST_EVENT.name}
                </a>{' '}
                in {monthYear(FIRST_EVENT.startDate!)}, from shooters and Rocket League to a poker
                night, a fantasy football league and an in-person Warhammer day in Houston.
              </>
            ) : null}
          </p>
          <p className="text-ink2">
            Sign-ups go out in the Discord first. Prize details stay there too, because contest
            rules differ from state to state.
          </p>
        </section>

        <section aria-labelledby="arena-fair" className="mb-12 max-w-[68ch]">
          <h2 id="arena-fair" className="h2 mb-3">
            Fair play
          </h2>
          <p className="text-ink2">
            The game boards run on the honour system. Your browser sends the score, and the server
            caps it at what the game can pay out and limits how fast scores can be posted. Agent
            boards are graded on the server. No score, rank or XP total on this site is tied to a
            prize.{' '}
            <a href="/arena/leaderboards/" className="link">
              See every board
            </a>
            .
          </p>
        </section>

        <div className="card mb-12 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[48ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Beat your best?</span> Post the score in the{' '}
            {site.discord.name} and call out your crew.
          </p>
          <DiscordButton>Join the Discord</DiscordButton>
        </div>

        <HubSpokes hub={HUB} />
      </div>
    </>
  );
}
