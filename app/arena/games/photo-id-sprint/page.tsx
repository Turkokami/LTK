import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { PhotoSprint, type SprintPhoto } from '@/components/arena/PhotoSprint';
import { ID_GROUPS, ID_PHOTOS } from '@/lib/content/id-photos';
import { PEST_GROUPS, PEST_ID_PATH } from '@/lib/content/pest-library';
import { ACE_PATH, getAceModule } from '@/lib/content/ace';
import { FEEDBACK_PAUSE_MS, hitsInARowFor, streakRunScore, STREAK_SCORING } from '@/lib/content/arena-scoring';
import { ACHIEVEMENTS, XP } from '@/lib/agent/config';
import { MISSION_POOL } from '@/lib/agent/missions';
import { abs, ID, site } from '@/lib/site.config';

/**
 * Arena → Games → Photo ID Sprint (game 2). Answer key = the pest-library group each photo
 * was sorted into during human review. Photos of tools, stations, treatment steps and other
 * non-pest subjects are filtered out so every question is answerable from the image.
 * CONVERSION CONTRACT: primary action "Start the clock"; secondary "Post your score on Discord".
 *
 * The game is a client leaf, so the explanation around it is server-rendered. The photo pool
 * table, score targets and timings are read from the data and the code, never typed in.
 */

const PATH = '/arena/games/photo-id-sprint/';
/** Groups with fewer photos than this are called out as thin, as an invitation to post more. */
const THIN = 5;

export const metadata: Metadata = pageMeta({
  title: 'Photo ID Sprint: name the pest from real job photos',
  description: `Real photos from pest control jobs, posted by the crew in the ${site.discord.name}. Name the pest group before the clock runs out. Sixty seconds, free.`,
  path: PATH,
});

/** "a", "a and b", "a, b and c". */
const listOf = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const secs = (ms: number) => (ms / 1000).toLocaleString('en-US', { maximumFractionDigits: 2 });

export default function PhotoSprintPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Arena', href: '/arena/' },
    { name: 'Photo ID Sprint', href: PATH },
  ];
  const graph = buildGraph({
    path: PATH,
    crumbs,
    primary: [
      {
        '@type': 'Game',
        '@id': `${abs(PATH)}#game`,
        name: 'Photo ID Sprint',
        description: 'A 60-second pest identification game built from real field photos posted by pest control professionals.',
        publisher: { '@id': ID.organization },
        isAccessibleForFree: true,
      },
    ],
  });

  const photos: SprintPhoto[] = ID_PHOTOS;
  const groups = ID_GROUPS;

  // The pool, group by group, with the ACE module each group maps to (if any).
  const pool = groups
    .map((g) => {
      const meta = PEST_GROUPS.find((p) => p.slug === g.slug);
      const mod = meta?.aceModule ? getAceModule(meta.aceModule) : undefined;
      return { ...g, photos: photos.filter((p) => p.group === g.slug).length, mod };
    })
    .sort((a, b) => b.photos - a.photos);
  const thin = pool.filter((g) => g.photos < THIN);
  const noModule = pool.filter((g) => !g.mod);
  const pause = FEEDBACK_PAUSE_MS['photo-id-sprint'];

  const mission = MISSION_POOL.find((m) => m.id === 'sprint-800');
  const sharpEye = ACHIEVEMENTS.find((a) => a.id === 'sharp-eye');
  const capScore = XP.gameCap * XP.gameScoreDivisor;
  const targets = [
    mission && { score: 800, pays: `Weekly mission “${mission.title}”, worth ${mission.xp} XP in a week it comes up` },
    sharpEye && { score: 1000, pays: `${sharpEye.name} achievement` },
    { score: capScore, pays: `The most XP one round can pay (${XP.gameCap})` },
  ].filter(Boolean) as { score: number; pays: string }[];

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell max-w-[56rem] pb-8">
        <p className="eyebrow mb-3">Arena &middot; Game 2</p>
        <h1 className="display mb-4">Photo ID Sprint</h1>
        <p className="lede mb-8">
          Every photo here came off a real job and was posted by someone in the crew. Termite tube or ant trail? Wasp
          nest or bee comb? You have sixty seconds. Call it.
        </p>

        <PhotoSprint photos={photos} groups={groups} discordInvite={site.discord.invite} libraryPath={PEST_ID_PATH} />

        <section aria-labelledby="ps-how" className="mt-14 max-w-[68ch]">
          <h2 id="ps-how" className="h2 mb-4">
            How a round plays
          </h2>
          <p className="mb-3 text-ink2">
            The pool is {photos.length} member photos, shuffled fresh every round. Some show the pest itself. Plenty
            show a nest, a sign or the damage left behind, which is what you usually walk up to on a job. Each photo
            gets four choices: the group it belongs to and three others drawn at random from the {groups.length} groups
            in the pool. Tap one or press 1 to 4.
          </p>
          <p className="mb-3 text-ink2">
            A right answer moves on after {secs(pause.hit)} seconds. A miss holds the photo for {secs(pause.miss)}{' '}
            seconds while the caption and the right group show, and the clock keeps running the whole time. Until you
            answer, the photo&rsquo;s description is hidden from screen readers too, so it can&rsquo;t give the
            answer away.
          </p>
          <p className="text-ink2">
            At the buzzer you see your score, accuracy and best streak, then a thumbnail of every photo you missed. Each
            one links to its group in the{' '}
            <a href={PEST_ID_PATH} className="link">
              Pest ID library
            </a>
            , where the same member photos are laid out by group, with ID notes where the crew has confirmed them.
          </p>
        </section>

        <section aria-labelledby="ps-key" className="mt-12 max-w-[68ch]">
          <h2 id="ps-key" className="h2 mb-4">
            Where the answer key comes from
          </h2>
          <p className="mb-3 text-ink2">
            The right answer is the group a person sorted the photo into when the member photo pack was reviewed for
            the Pest ID library. It is not a machine&rsquo;s guess at the species. Shots of tools, bait stations,
            treatment steps and other things that aren&rsquo;t a pest were filtered out, so every photo can be
            answered from the picture alone.
          </p>
          <p className="text-ink2">
            The game asks for the group, not the species. On a real call the first job is the same: is this a termite
            problem or an ant problem, stinging insects or something that wandered in? Get the group right and you know
            which inspection to run next.
          </p>
        </section>

        <section aria-labelledby="ps-pool" className="mt-12">
          <h2 id="ps-pool" className="h2 mb-4">
            What&rsquo;s in the photo pool
          </h2>
          <p className="mb-5 max-w-[68ch] text-ink2">
            Each group links to its page in the Pest ID library. Where the group lines up with an ACE study module, the
            module is linked too.{' '}
            {noModule.length
              ? `${noModule.length === 1 ? 'One group has' : `${noModule.length} groups have`} no matching ACE study module.`
              : null}
          </p>
          <div className="overflow-x-auto rounded-[var(--radius)] border border-rule">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-stock2 text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Pest group
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Photos
                  </th>
                  <th scope="col" className="px-4 py-3">
                    ACE study module
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-ink2">
                {pool.map((g) => (
                  <tr key={g.slug}>
                    <th scope="row" className="px-4 py-3 font-normal">
                      <a href={`${PEST_ID_PATH}${g.slug}/`} className="link">
                        {g.name}
                      </a>
                    </th>
                    <td className="px-4 py-3">{g.photos}</td>
                    <td className="px-4 py-3">
                      {g.mod ? (
                        <a href={`${ACE_PATH}${g.mod.slug}/`} className="link">
                          {g.mod.n}. {g.mod.name}
                        </a>
                      ) : (
                        'None'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {thin.length ? (
            <p className="mt-3 max-w-[68ch] text-sm text-ink3">
              Thin groups turn up as the answer less often:{' '}
              {listOf(thin.map((g) => `${g.name.toLowerCase()} (${g.photos} photo${g.photos === 1 ? '' : 's'})`))}.
              Good photos of those are what the pool needs most.
            </p>
          ) : null}
        </section>

        <section aria-labelledby="ps-score" className="mt-12">
          <h2 id="ps-score" className="h2 mb-4">
            What a score takes
          </h2>
          <p className="mb-5 max-w-[68ch] text-ink2">
            Same points as the ACE Speed Round: {STREAK_SCORING.base} a right answer plus {STREAK_SCORING.perStreak} for
            every answer already in your streak. The answer pauses run longer than the Speed Round&rsquo;s, so every
            miss here costs more clock. Your score divided by {XP.gameScoreDivisor} goes to your{' '}
            <a href="/arena/agent/" className="link">
              Agent file
            </a>
            , up to {XP.gameCap} XP a round.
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
        </section>

        <section aria-labelledby="ps-more" className="mt-12 max-w-[68ch]">
          <h2 id="ps-more" className="h2 mb-4">
            The same photos, played other ways
          </h2>
          <p className="mb-3 text-ink2">
            The{' '}
            <a href="/arena/daily/" className="link">
              Daily Drop
            </a>{' '}
            pulls one photo a day from this pool and pairs it with an ACE question, with no clock. It suits a slower
            look. When you keep mixing up two pests that genuinely look alike,{' '}
            <a href="/arena/games/lookalike-showdown/" className="link">
              Lookalike Showdown
            </a>{' '}
            drills pairs like that.
          </p>
          <p className="text-ink2">
            Your best score posts to the Photo ID Sprint board when you beat it on this device. That board shows the
            top 20 and runs on the honour system, under the rules on the{' '}
            <a href="/arena/leaderboards/" className="link">
              leaderboards page
            </a>
            .
          </p>
        </section>

        <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[46ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Got a photo that would stump the crew?</span> Post it in the{' '}
            {site.discord.name}. Member photos are where this game&rsquo;s pool comes from.
          </p>
          <DiscordButton>Post a stumper</DiscordButton>
        </div>
      </div>
    </>
  );
}
