import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { getHub } from '@/lib/content/hubs';
import { HubSpokes } from '@/components/site/HubSpokes';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { DiscordButton } from '@/components/community/Discord';
import { ACE_MODULES, ACE_PATH, ALL_QUESTIONS } from '@/lib/content/ace';
import { EXAM_CATEGORIES, EXAM_PREP_PATH } from '@/lib/content/exam-prep';
import { PEST_GROUPS, PEST_ID_PATH } from '@/lib/content/pest-library';
import { PUBLISHED_STATES } from '@/lib/content/states';
import { PHOTO_ID_TIP } from '@/lib/content/community';
import { EDITOR } from '@/lib/content/editorial';
import { site } from '@/lib/site.config';
import { ASSETS } from '@/lib/brand';

const HUB = getHub('academy');

/**
 * Outbound primary authorities cited in visible text on this page. Opened 2026-11-30.
 *   ACE: ESA Certification's ACE page (eligibility; "a minimum of 40 hours of self-preparation").
 *   EPA: the 2017 final rule on certifying restricted-use pesticide applicators, which
 *        "establishes a maximum recertification period of 5 years".
 */
const ACE_OFFICIAL = { label: 'ACE program page', url: 'https://entocert.org/ace' };
const EPA_RULE = {
  label: 'Federal Register, January 4, 2017',
  url: 'https://www.federalregister.gov/documents/2017/01/04/2016-30332/pesticides-certification-of-pesticide-applicators',
};
const VERIFIED_ON = '2026-11-30';

export const metadata: Metadata = pageMeta({
  title: 'Licensing, CEUs and training',
  description:
    'Pest control licensing and CEU rules by state, exam prep by licence category, free ACE study modules and a practice test, plus a field-photo pest ID library.',
  path: HUB.path,
});

function Outbound({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}

export default function Page() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: HUB.eyebrow, href: HUB.path },
  ];
  const graph = buildGraph({ path: HUB.path, pageType: 'CollectionPage', crumbs });
  const studyGroup = site.discord.channels.find((c) => c.name === 'Group training');

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell pb-16">
        <p className="eyebrow mb-3">{HUB.eyebrow}</p>
        <h1 className="display mb-6 max-w-[18ch]">{HUB.title}</h1>

        <div className="mb-8 max-w-[52rem]">
          <QuickAnswer
            question="How do pest control licensing, CEUs and the ACE fit together?"
            answer={
              <>
                Start with your state&rsquo;s licence: the agency, the categories and the exam for
                each. Study for those category exams next, then keep the licence current with the
                continuing-education hours your state sets per renewal cycle. The ACE credential
                from the Entomological Society of America comes later, once you hold a licence and
                have field years behind you.
              </>
            }
            fact={
              <>
                ESA&rsquo;s ACE program asks for a current U.S. pesticide applicator&rsquo;s license
                and at least 5 years of verifiable pest management experience (
                <Outbound href={ACE_OFFICIAL.url}>ESA Certification: ACE</Outbound>).
              </>
            }
            verifiedOn={VERIFIED_ON}
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <p className="lede mb-10">{HUB.blurb}</p>

        {/* Featured: ACE Prep, the Academy's flagship study track. */}
        <a href={ACE_PATH} className="discord-band group mb-12 block">
          <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto]">
            <img src={ASSETS.mark} alt="" width={88} height={88} className="hidden rounded-full md:block" />
            <div>
              <p className="eyebrow mb-2">New &middot; ACE Prep</p>
              <p className="h2 mb-2 group-hover:text-blood">Study for the ACE exam, free.</p>
              <p className="max-w-[60ch] text-ink2">
                {ACE_MODULES.length} study modules, a {ALL_QUESTIONS.length}-question practice test,
                flashcards, a glossary, podcast episodes and slide decks, plus a study group
                in the Discord.
              </p>
            </div>
            <span className="btn btn--lg">Start studying</span>
          </div>
        </a>

        <a href="/academy/pest-id/" className="card group mb-12 flex flex-wrap items-center justify-between gap-4 p-6">
          <span>
            <span className="eyebrow mb-1">Pest ID library</span>
            <span className="h2 block group-hover:text-blood">Real field photos, sorted by pest</span>
            <span className="mt-1 block max-w-[60ch] text-ink2">Posted by the crew, with the ID notes the community&rsquo;s entomologists confirmed.</span>
          </span>
          <span className="btn btn--ghost btn--lg">Browse the library</span>
        </a>

        <section aria-labelledby="study-order" className="mb-14">
          <h2 id="study-order" className="h2 mb-2">
            Where to start, by where you are
          </h2>
          <p className="mb-6 max-w-[62ch] text-ink2">
            Most people move through the Academy in roughly this order. Skip to the step you are on.
          </p>
          <ol className="prose-bulletin space-y-8">
            <li>
              <h3 className="h3 mb-2">1. Getting your first licence</h3>
              <p>
                Your state decides everything at this stage: which agency licenses you, what it calls
                each category and what each exam covers. Open your state on the{' '}
                <a href="/academy/licensing/">licensing pages</a> first. {PUBLISHED_STATES.length}{' '}
                states are up, each checked against its own agency and dated. Still picking a lane?
                The <a href="/fields/">field guides</a> explain what each kind of pest work involves
                and who licenses it.
              </p>
            </li>
            <li>
              <h3 className="h3 mb-2">2. Passing the category exam</h3>
              <p>
                Take one category at a time. <a href={EXAM_PREP_PATH}>Exam prep</a> covers{' '}
                {EXAM_CATEGORIES.length} of them, and each one is paired with the ACE study modules
                that deal with the same pests, so the reading pays off a second time if you go for
                the ACE later. Read the exam outline on your state agency&rsquo;s site before you
                start, because states name and split their categories differently.
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem]">
                {EXAM_CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <a href={`${EXAM_PREP_PATH}${c.slug}/`}>{c.name}</a>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <h3 className="h3 mb-2">3. Keeping the licence current</h3>
              <p>
                Once you pass, the renewal clock starts. <a href="/academy/ceu/">CEU requirements</a>{' '}
                are published state by state and, where a state splits them, category by category.
                That is on purpose. A pooled total is the most common way a technician ends up short
                at renewal.
              </p>
              <p>
                For applicators certified to use restricted-use pesticides there is also a federal
                limit: EPA&rsquo;s 2017 certification rule set a maximum recertification period of 5
                years (<Outbound href={EPA_RULE.url}>{EPA_RULE.label}</Outbound>). Your state sets the
                actual cycle and the hours.
              </p>
            </li>
            <li>
              <h3 className="h3 mb-2">4. Sharpening your ID</h3>
              <p>
                Identification sits under every category exam. The{' '}
                <a href={PEST_ID_PATH}>pest ID library</a> sorts the field photos members have posted
                into {PEST_GROUPS.length} groups, each linked to the field guide that covers it. Got an
                unknown on a job? Post it in the Pest ID help channel. {PHOTO_ID_TIP}
              </p>
            </li>
            <li>
              <h3 className="h3 mb-2">5. Going for the ACE</h3>
              <p>
                The Associate Certified Entomologist credential comes after some years in the
                field. ESA&rsquo;s <Outbound href={ACE_OFFICIAL.url}>{ACE_OFFICIAL.label}</Outbound>{' '}
                asks for a current U.S. applicator&rsquo;s licence, at least 5 years of verifiable
                pest management experience and the ability to pass an exam on structural pest
                control, and tells candidates to plan on at least 40 hours of self-preparation.{' '}
                <a href={ACE_PATH}>ACE Prep</a> splits that into {ACE_MODULES.length} study modules
                and a {ALL_QUESTIONS.length}-question practice test, with flashcards, a glossary and
                the slide decks alongside.
              </p>
            </li>
          </ol>
        </section>

        <section aria-labelledby="stamps" className="mb-14 max-w-[52rem]">
          <h2 id="stamps" className="h2 mb-3">
            Verified or Updated: what the date means
          </h2>
          <div className="prose-bulletin">
            <p>
              Licensing and CEU records carry a Verified date, meaning the figure was checked against
              the state agency on that day. ACE study material carries an Updated date instead. It is
              our own study material, ported from the ACE Prep app, and not a statement from ESA about
              what is on the exam. Where one of our pages and the agency or ESA disagree, go with the
              agency or ESA.
            </p>
            <p>
              Rules change between checks. If the page for your state looks stale, flag it in the{' '}
              {site.discord.name} so it gets rechecked against the source.
            </p>
          </div>
        </section>

        <div className="card mb-14 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[52ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Study with people who have sat the exam.</span>{' '}
            {studyGroup
              ? `The ${studyGroup.name.toLowerCase()} channel runs ${studyGroup.blurb.charAt(0).toLowerCase()}${studyGroup.blurb.slice(1)}`
              : null}
          </p>
          <DiscordButton variant="ghost">Find a study group</DiscordButton>
        </div>

        <HubSpokes hub={HUB} />
      </div>
    </>
  );
}
