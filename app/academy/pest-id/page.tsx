import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { EDITOR } from '@/lib/content/editorial';
import { PEST_GROUPS, PEST_ID_PATH } from '@/lib/content/pest-library';
import { photosFor } from '@/lib/content/community-photos';
import { ID_NOTES, PHOTO_ID_TIP } from '@/lib/content/community';
import { ID_PHOTOS } from '@/lib/content/id-photos';
import { LOOKALIKES } from '@/lib/content/lookalikes';
import { abs, site } from '@/lib/site.config';

export const metadata: Metadata = pageMeta({
  title: 'Pest ID library: real field photos from working pros',
  description: `A pest ID library built from real field photos posted by pest control pros in the ${site.discord.name}, with the ID notes the community's entomologists confirmed.`,
  path: PEST_ID_PATH,
});

/** Date the outbound sources below were opened and the copy last revised. Study material: "Updated". */
const UPDATED_ON = '2026-11-30';

/**
 * Outbound primary authorities cited in visible text on this page, opened on UPDATED_ON.
 * The figures quoted from them also appear, in context, in the matching group guide
 * (lib/content/academy-pest-id-guides.ts).
 */
const SOURCES = {
  epaLifeCycle: 'https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle',
  ucCockroaches: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html',
  iastateBatBugs: 'https://yardandgarden.extension.iastate.edu/article/2023/07/bed-bugs-or-bat-bugs-id-crucial-management',
  tamuAsian: 'https://urbanentomology.tamu.edu/cockroaches/asian-cockroach/',
} as const;

function Outbound({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="link" target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function PestIdIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy/' },
    { name: 'Pest ID library', href: PEST_ID_PATH },
  ];
  const graph = buildGraph({
    path: PEST_ID_PATH,
    pageType: 'CollectionPage',
    crumbs,
    primary: [
      {
        '@type': 'ItemList',
        '@id': `${abs(PEST_ID_PATH)}#groups`,
        name: 'Pest ID library',
        numberOfItems: PEST_GROUPS.length,
        itemListElement: PEST_GROUPS.map((g, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: g.name,
          url: abs(`${PEST_ID_PATH}${g.slug}/`),
        })),
      },
    ],
  });

  // Every count on this page is computed from the library data, so none can drift from the groups.
  const total = PEST_GROUPS.reduce((n, g) => n + photosFor(...g.sections).length, 0);
  const groupNotes = PEST_GROUPS.map((g) => g.notes.flatMap((k) => ID_NOTES[k] ?? []));
  // The ant-or-termite note is shared by two groups; count each note once.
  const noteCount = new Set(groupNotes.flat().map((n) => n.title)).size;
  const groupsWithNotes = groupNotes.filter((n) => n.length > 0).length;
  const guided = PEST_GROUPS.filter((g) => g.guide);
  const withField = PEST_GROUPS.filter((g) => g.field).length;
  const withAce = PEST_GROUPS.filter((g) => g.aceModule).length;
  const pestIdChannel = site.discord.channels.find((c) => c.name === 'Pest ID help');
  const hasRoachPair = LOOKALIKES.some((p) => p.id === 'roaches');
  const hasBatBugPair = LOOKALIKES.some((p) => p.id === 'bed-bat');

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-8">
        <p className="eyebrow mb-3">Academy &middot; Pest ID library</p>
        <h1 className="display mb-4 max-w-[18ch]">Real pests, real jobs, real photos.</h1>

        <div className="mb-8 mt-6 max-w-[52rem]">
          <QuickAnswer
            question={`How do pest pros use the ${site.shortName} pest ID library?`}
            answer={
              <>
                Pick the pest group, compare your find against {total} field photos posted by pros in the{' '}
                {site.discord.name}, and read the ID notes the crew has confirmed. For {guided.length} of the{' '}
                {PEST_GROUPS.length} groups, sourced field ID marks from agencies and extension services go
                deeper. If the photos don&rsquo;t settle it, post your own shot with a coin for scale.
              </>
            }
            fact={
              <>
                EPA lists a bed bug egg at 1 mm and a first-stage nymph at 1.5 mm (
                <Outbound href={SOURCES.epaLifeCycle}>EPA: bed bug life cycle</Outbound>), which is why a coin
                in the frame matters.
              </>
            }
            verifiedOn={UPDATED_ON}
            stampLabel="Updated"
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <p className="lede mb-8">
          No stock images. Every photo came off a member&rsquo;s job, and each group links to the field guide
          and study module that go deeper.
        </p>
        <div className="mb-10 flex flex-wrap items-center gap-3">
          <DiscordButton size="lg">Post a bug for ID</DiscordButton>
          <p className="text-sm text-ink3">Tip: {PHOTO_ID_TIP}</p>
        </div>

        <ul className="mb-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PEST_GROUPS.map((g) => {
            const photos = photosFor(...g.sections);
            const lead = photos[0];
            return (
              <li key={g.slug}>
                <a href={`${PEST_ID_PATH}${g.slug}/`} className="card group flex h-full flex-col overflow-hidden">
                  {lead ? (
                    <span className="block aspect-[16/9] overflow-hidden border-b border-rule bg-stock2">
                      <img
                        src={lead.src}
                        alt=""
                        width={lead.width}
                        height={lead.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-[1.03] group-hover:opacity-100 motion-reduce:transition-none"
                      />
                    </span>
                  ) : null}
                  <span className="flex flex-1 flex-col p-5">
                    <span className="h3 mb-2 group-hover:text-blood">{g.name}</span>
                    <span className="mb-3 text-sm leading-relaxed text-ink2">{g.blurb}</span>
                    <span className="mono mt-auto text-ink3">
                      {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
                      {g.guide ? <> &middot; sourced ID guide</> : null}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="prose-bulletin max-w-[62ch]">
          <h2 className="h2 mb-3">What the library holds</h2>
          <p>
            {PEST_GROUPS.length} pest groups, {total} member photos, and {noteCount} ID notes the crew has
            confirmed in the Discord, spread across {groupsWithNotes} of the groups. Photos are credited
            &ldquo;{site.shortName} member&rdquo; with no handles, and each one went through review before it
            was published. Shots showing identifiable people, license plates, business names or competitor
            labels were left out, and so were graphic content, screenshots, stock images and blurry or
            off-topic photos.
          </p>
          {guided.length ? (
            <>
              <p>
                {guided.length} {guided.length === 1 ? 'group also carries' : 'groups also carry'} sourced
                field ID notes, written from agency and land-grant extension pages, with the date the sources
                were checked and the full source list on the page:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-5">
                {guided.map((g) => (
                  <li key={g.slug}>
                    <a href={`${PEST_ID_PATH}${g.slug}/`} className="link">
                      {g.name}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <p>
            {withField === PEST_GROUPS.length ? 'Every group' : `${withField} of the ${PEST_GROUPS.length} groups`}{' '}
            {withField === PEST_GROUPS.length || withField === 1 ? 'links' : 'link'} to a field guide, and {withAce} to an ACE study module.
          </p>

          <h2 className="h2 mb-3 mt-10">Using it on a call</h2>
          <ol className="mb-4 list-decimal space-y-3 pl-5">
            <li>
              <span className="font-semibold text-ink">Narrow it to a group first.</span> Where you found it
              and what it was doing usually gets you to the right card before you look at a single field
              mark.
            </li>
            <li>
              <span className="font-semibold text-ink">Compare like with like.</span> Each photo carries a
              caption and the date it was posted. Match the angle and the life stage as well as the color.
            </li>
            <li>
              <span className="font-semibold text-ink">Shoot your own and post it.</span> Get scale in the
              frame, then{' '}
              {pestIdChannel ? (
                <>
                  drop it in {pestIdChannel.name} on the Discord. {pestIdChannel.blurb}
                </>
              ) : (
                <>post it on the Discord.</>
              )}
            </li>
            <li>
              <span className="font-semibold text-ink">Keep the specimen when a photo can&rsquo;t decide.</span>{' '}
              Some IDs turn on characters a phone rarely catches. Iowa State separates a bat bug from a bed bug
              by the length of the fringe hairs behind the head (
              <Outbound href={SOURCES.iastateBatBugs}>Iowa State Extension</Outbound>). Texas A&amp;M says the
              Asian cockroach is, for practical purposes, identical in appearance to the German, so behavior
              tells them apart (<Outbound href={SOURCES.tamuAsian}>Texas A&amp;M urban entomology</Outbound>).
              Vial the bug, or leave a sticky trap and come back for it.
            </li>
            <li>
              <span className="font-semibold text-ink">Then go deeper.</span> Each group page links its field
              guide and study module, and the sourced guides end with their source lists so you can check the
              original.
            </li>
          </ol>

          <h2 className="h2 mb-3 mt-10">Why the ID decides the job</h2>
          <p>
            UC IPM says an adult German cockroach can hide in a crack 1/16 inch wide (
            <Outbound href={SOURCES.ucCockroaches}>UC IPM Pest Notes: Cockroaches</Outbound>), so the species
            tells you how small the gaps are that you have to treat and seal. Iowa State warns that a bat bug
            mistaken for a bed bug can mean hundreds or even thousands of dollars wasted on management,
            because the job has to start with the bats.
          </p>

          <h2 className="h2 mb-3 mt-10">Practice the ID</h2>
          <p>
            <a href="/arena/games/photo-id-sprint/" className="link">
              Photo ID Sprint
            </a>{' '}
            puts {ID_PHOTOS.length} library photos against a 60-second clock: name the group before time runs
            out.{' '}
            <a href="/arena/games/lookalike-showdown/" className="link">
              Lookalike Showdown
            </a>{' '}
            hands you a field-ID clue and two commonly confused pests, across {LOOKALIKES.length} pairs
            {hasRoachPair && hasBatBugPair
              ? ', German against American cockroach and bed bug against bat bug among them'
              : null}
            .
          </p>
        </div>
      </div>
    </>
  );
}
