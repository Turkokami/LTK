import type { Metadata } from 'next';
import { PhotoStrip } from '@/components/ui/PhotoStrip';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { FORUM_CATEGORIES, getHub } from '@/lib/content/hubs';
import { HubSpokes } from '@/components/site/HubSpokes';
import { site } from '@/lib/site.config';
import { EPISODES, PODCAST_PATH } from '@/lib/content/podcast';
import { PHOTO_ID_TIP } from '@/lib/content/community';
import { DiscordButton, DiscordChannels } from '@/components/community/Discord';

/**
 * /community/ — the hub. Every fact on this page comes from the repo:
 *   - member count, weekly active, origin, where the rules live: site.community (owner
 *     questionnaire 2026-09-29), stated as the owner's figures
 *   - who is in the room, open invite, busiest hours: app/join/page.tsx
 *   - house rules (off-label advice, disagreements, promotion, privacy): app/about/code-of-conduct/
 *   - "not an accredited body": app/about/page.tsx (owner boundary)
 *   - photo tip: PHOTO_ID_TIP; member content is paraphrased, dated, role-credited:
 *     lib/content/community.ts header and docs/CONTENT-RESEARCH.md (Discord content pack)
 *   - first sponsored tournament March 2025, PestWorld 2025 house: lib/content/timeline.ts
 *   - meetups, career days, the championship: app/community/events/page.tsx
 * CONVERSION: one primary action, the Discord. "See what's on" stays a ghost button.
 */

const HUB = getHub('community');

export const metadata: Metadata = pageMeta({
  title: 'Pest control community: Discord, forums and chapters',
  description:
    `Join the ${site.discord.name} for shop talk, pest ID help, the podcast and group training, plus events, meetups and state chapters for pest management pros.`,
  path: HUB.path,
});

/** Pages on this site built from what members posted in the Discord. Routes all exist under app/. */
const FROM_MEMBERS: { href: string; label: string; blurb: string }[] = [
  {
    href: '/lab/crew-picks/',
    label: 'Crew picks',
    blurb: 'Sprayers, traps, exclusion hardware, apps and boots members run, with what they said about each.',
  },
  {
    href: '/academy/pest-id/',
    label: 'Pest ID library',
    blurb: 'Field photos from members’ routes, plus ID notes the community has confirmed.',
  },
  {
    href: '/trade/pay-and-pricing/',
    label: 'Pay and pricing talk',
    blurb: 'Pay and pricing figures members posted, each one dated, next to national BLS data.',
  },
  {
    href: '/academy/resources/',
    label: 'Resources the crew recommends',
    blurb: 'Podcasts, courses and lookup tools members point each other to.',
  },
  {
    href: '/trade/jobs/',
    label: 'Job leads',
    blurb: 'Roles posted in #job-board. Leads, not verified listings, so check with the poster first.',
  },
  {
    href: '/arena/field-challenges/',
    label: 'Field challenges',
    blurb: 'Photo hunts built from real routes.',
  },
];

export default function Page() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: HUB.eyebrow, href: HUB.path },
  ];
  const graph = buildGraph({ path: HUB.path, pageType: 'CollectionPage', crumbs });
  const c = site.community;

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell pb-16">
        <p className="eyebrow mb-3">{HUB.eyebrow}</p>
        <h1 className="display mb-5 max-w-[18ch]">{HUB.title}</h1>
        <p className="lede mb-8">
          {site.shortName} is a free community for people who work in pest control, and it lives in the{' '}
          {site.discord.name}: {c.members} members as of {c.membersAsOf}, with {c.weeklyActive} active in a
          typical week by the owner&rsquo;s count. The forums and chapters on this site are still being built.
          The conversation isn&rsquo;t waiting for them.
        </p>
        <div className="mb-14 flex flex-wrap gap-3">
          <DiscordButton size="lg">Jump into the Discord</DiscordButton>
          <a href="/community/events/" className="btn btn--ghost btn--lg">
            See what&rsquo;s on
          </a>
        </div>

        <section aria-labelledby="who" className="mb-14 max-w-[68ch]">
          <h2 id="who" className="h2 mb-3">
            Who&rsquo;s in the room
          </h2>
          <p className="mb-4 text-ink2">
            Technicians, managers, owners, entomologists, sales reps and office staff, from first-year techs
            to veterans. Competitors share the room too. It&rsquo;s an informal hangout for professionals,
            busiest on weekdays during working hours.
          </p>
          <p className="mb-4 text-ink2">{c.origin}</p>
          <p className="text-ink2">
            Joining is an open invite with no licence check. {site.shortName} is an informal community,
            not an accredited body, a certifying organisation or a trade association, so a username in
            there isn&rsquo;t a credential. When an argument is about a product, the label
            settles it.{' '}
            <a href="/join/" className="link">
              How joining works
            </a>
          </p>
        </section>

        <section aria-labelledby="discord-inside" className="mb-14">
          <h2 id="discord-inside" className="h2 mb-2">
            What you&rsquo;ll find in there
          </h2>
          <p className="mb-6 max-w-[60ch] text-ink2">
            Real techs, real questions, fast answers. Bring a photo of that bug, a pricing question or an exam
            you&rsquo;re dreading. Somebody&rsquo;s been there.
          </p>
          <DiscordChannels />
        </section>

        <section aria-labelledby="good-answer" className="mb-14 max-w-[68ch]">
          <h2 id="good-answer" className="h2 mb-3">
            How to get a good answer
          </h2>
          <ul className="list-disc space-y-3 pl-5 text-ink2">
            <li>
              For pest ID, the photo does most of the work. {PHOTO_ID_TIP} Say where you found it and what
              kind of building it was.
            </li>
            <li>
              For a treatment question, name the pest, the site and what you&rsquo;ve already put down. The
              label is the law in there: advice that could be unsafe or illegal, like off-label use or
              unlicensed work, gets called out, and taken down when it needs to be.
            </li>
            <li>Argue technique all you like. If it turns personal, the people involved get separated.</li>
            <li>Selling and recruiting have to be industry-related, and job posts go in #job-board.</li>
          </ul>
          <p className="mt-4 text-ink2">
            The full rules are in {c.rulesLiveIn}.{' '}
            <a href="/about/code-of-conduct/" className="link">
              House rules
            </a>{' '}
            is the short version, including the privacy line: this site never quotes the Discord word for
            word and never names a member who hasn&rsquo;t chosen to be named.
          </p>
        </section>

        <section aria-labelledby="from-members" className="mb-14">
          <h2 id="from-members" className="h2 mb-2">
            Built from member posts
          </h2>
          <p className="mb-6 max-w-[64ch] text-ink2">
            Some of what members share in the Discord ends up on this site, paraphrased, dated and credited
            to a role such as &ldquo;{site.shortName} member&rdquo; rather than a name. These are member
            reports, not verified data, and the pages carrying them label them that way.
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {FROM_MEMBERS.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="card group block h-full p-5">
                  <span className="h3 block group-hover:text-blood">{p.label}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink2">{p.blurb}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {EPISODES[0] ? (
        <a href={PODCAST_PATH} className="card group mb-14 grid items-center gap-5 p-5 sm:grid-cols-[auto_1fr_auto]">
          <img
            src={`https://i.ytimg.com/vi/${EPISODES[0].youtubeId}/hqdefault.jpg`}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            className="hidden aspect-video w-44 rounded-md object-cover sm:block"
          />
          <span>
            <span className="eyebrow mb-1">The podcast</span>
            <span className="h3 block group-hover:text-blood">{EPISODES[0].title}</span>
            <span className="mt-1 block text-sm text-ink2">{EPISODES[0].hook}</span>
          </span>
          <span className="btn btn--ghost">Watch</span>
        </a>
        ) : null}

        <section aria-labelledby="off-screen" className="mb-14 max-w-[68ch]">
          <h2 id="off-screen" className="h2 mb-3">
            Off the screen
          </h2>
          <p className="mb-4 text-ink2">
            {site.shortName} started as a video game group, and game nights are still a big part of it,
            along with the {site.championship.name}, which moves to a different game each time. Sponsored
            tournaments have run since March 2025. In person, members meet at quarterly meetups and trade
            shows, the {site.shortName} house at PestWorld 2025 among them, and at career days and job fairs
            where people are deciding whether to get into the trade.
          </p>
          <p className="text-ink2">
            <a href="/community/events/" className="link">
              What&rsquo;s on
            </a>{' '}
            has the schedule and the league that&rsquo;s running now.{' '}
            <a href="/community/gallery/" className="link">
              {site.shortName} in pictures
            </a>{' '}
            has the photos.
          </p>
        </section>

        <section aria-labelledby="forums-chapters" className="mb-14 max-w-[68ch]">
          <h2 id="forums-chapters" className="h2 mb-3">
            Forums and chapters: where they stand
          </h2>
          <p className="mb-4 text-ink2">
            The{' '}
            <a href="/community/forums/" className="link">
              forums
            </a>{' '}
            have {FORUM_CATEGORIES.length} categories, from termite and rodents to sales and rookies. Threads
            open with the founding cohort, because a forum with nobody in it teaches the first people through
            the door that nobody&rsquo;s here. Until then, the same questions get asked and answered in the
            Discord.
          </p>
          <p className="text-ink2">
            <a href="/community/chapters/" className="link">
              State chapters
            </a>{' '}
            run on members, not staff. A chapter starts when the first few people working in the same state
            raise their hand in the Discord, and its meetups are organised by members.
          </p>
        </section>

        <PhotoStrip
          title={`${site.shortName} in pictures`}
          srcs={['/gallery/pestworld-2025-crew.webp', '/gallery/pests-and-pixels.webp', '/gallery/clocking-in-meme.webp', '/gallery/merch-lab-coat-patch.webp']}
          className="mb-12"
        />

        <HubSpokes hub={HUB} />
      </div>
    </>
  );
}
