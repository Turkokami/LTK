import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { AceNav } from '@/components/ace/AceNav';
import { Flashcards } from '@/components/ace/Flashcards';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { EDITOR } from '@/lib/content/editorial';
import { ACE_PATH, aceGlossaryTerms, deckPath, storedProductFlashcards } from '@/lib/content/ace';
import { ACE_EXAM, ACE_FACTS_OPENED, ACE_REQUIREMENTS, ESA_URLS } from '@/lib/content/academy-ace-tools';

const PATH = `${ACE_PATH}flashcards/`;

/** Card counts come from the data, so the copy stays right when cards are added. */
const ACE_COUNT = aceGlossaryTerms.length;
const STORED_COUNT = storedProductFlashcards.length;
const TOTAL = ACE_COUNT + STORED_COUNT;
const ID_WEIGHT = ACE_EXAM.domains[0].weight;

/** Every outbound source this page cites, all opened on ACE_FACTS_OPENED. */
const SOURCES = [
  { label: 'ESA Certification: Associate Certified Entomologist (ACE)', url: ESA_URLS.program },
  { label: 'ESA Certification: ACE exam', url: ESA_URLS.exam },
  { label: 'ESA Certification: ACE eligibility', url: ESA_URLS.eligibility },
  { label: 'ESA Certification: ACE renewal', url: ESA_URLS.renew },
  { label: 'EPA Label Review Manual, chapter 7: Precautionary statements (March 2018)', url: 'https://www.epa.gov/sites/production/files/2018-04/documents/chap-07-mar-2018.pdf' },
  { label: 'University of Minnesota Extension: Pantry pests, insects found in stored food', url: 'https://extension.umn.edu/household-insects/pantry-pests-insects-found-stored-food' },
  { label: 'Purdue Extension E-37: Insect pests of home stored foods (2019)', url: 'https://www.extension.entm.purdue.edu/publications/E-37.pdf' },
];

export const metadata: Metadata = pageMeta({
  title: 'ACE flashcards: key terms and stored product pests',
  description:
    'Free ACE exam flashcards: core entomology and IPM terms plus a stored-product pest deck, each with what it means in the field. Shuffle and study anywhere.',
  path: PATH,
});

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="link" target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function FlashcardsPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy/' },
    { name: 'ACE Prep', href: ACE_PATH },
    { name: 'Flashcards', href: PATH },
  ];
  const graph = buildGraph({ path: PATH, crumbs });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell max-w-[52rem] pb-8">
        <p className="eyebrow mb-3">ACE Prep &middot; Flashcards</p>
        <h1 className="display mb-6">Flashcards</h1>
        <AceNav current="flashcards" />

        <div className="mb-8">
          <QuickAnswer
            question="What do the LTK ACE flashcards cover?"
            answer={`${TOTAL} cards in two decks. The ACE terms deck has ${ACE_COUNT} cards running from insect biology and IPM through formulations, toxicology and the main pest groups. The stored product deck has ${STORED_COUNT} cards on pantry and grain pests. Each card shows a term; flip it for the definition and a note on why it matters on the job.`}
            fact={`ESA weights Inspection and Identification at ${ID_WEIGHT}% of the ACE exam, the largest of its four domains.`}
            verifiedOn={ACE_FACTS_OPENED}
            stampLabel="Updated"
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <p className="lede mb-8">
          Pick a deck, then tap a card to flip it. Every card has the definition and how it
          matters on the job.
        </p>

        <Flashcards
          decks={[
            { id: 'ace', name: 'ACE terms', cards: aceGlossaryTerms },
            { id: 'stored', name: 'Stored product pests', cards: storedProductFlashcards },
          ]}
        />

        <div className="prose-bulletin mt-12">
          <h2 className="h2 mb-3">What&rsquo;s in each deck</h2>
          <p>
            The ACE terms deck ({ACE_COUNT} cards) starts with arthropod basics such as
            metamorphosis and spiracles, covers IPM terms like the pest triangle and action
            thresholds, moves through EC, SC and microencapsulated formulations, LD50 and the main
            insecticide classes, then picks up the words each pest group brings with it: ootheca
            and coprophagy for cockroaches, budding and trophallaxis for ants, frass and the two
            termite types for wood destroyers, necrotic venom and Lyme disease for the biters.
          </p>
          <p>
            The stored product deck ({STORED_COUNT} cards) goes deeper on one module. It sorts
            pests by how they feed (internal feeders, external feeders, scavengers and secondary
            pests), drills the antenna shapes that separate one beetle from the next, and gives
            each of the common weevils, moths and grain beetles its own card. Control gets cards
            too: heat, cold, pheromone traps, stock rotation, exclusion and sanitation.
          </p>

          <h2 className="h2 mb-3 mt-10">How the cards work</h2>
          <p>
            The front shows the term and where you are in the deck. Tap the card, or press Space
            or Enter once it has focus, to see the back: the definition, then an &ldquo;In the
            field&rdquo; note on how the term shows up on a real account. Previous and Next step
            through the deck and wrap around at the end. Shuffle puts the current deck in a new
            random order, which is worth doing once you start recognizing cards by position
            rather than by content. Switching decks starts the new one from the first card.
          </p>
          <p>
            The cards don&rsquo;t save progress. When you want to mark terms you know, hide them
            and search the rest, use the{' '}
            <a href={`${ACE_PATH}glossary/`} className="link">
              ACE glossary
            </a>
            , which holds the same {TOTAL} terms and remembers your known list in this browser.
          </p>

          <h2 className="h2 mb-3 mt-10">Using them to study for the ACE</h2>
          <p>
            ESA recommends at least {ACE_REQUIREMENTS.minStudyHours} hours of self-study whatever
            your experience, and <Out href={ESA_URLS.program}>its ACE page</Out> says this is not
            an exam you can cram for. Flashcards suit short sessions spread over weeks, which fits
            that advice better than one long night before the test. The exam is{' '}
            {ACE_EXAM.questions} multiple-choice and true-false questions with a{' '}
            {ACE_EXAM.passPercent}% pass mark, and ESA builds it around tasks: inspecting and
            identifying, monitoring, choosing controls and judging the results. Once a deck feels
            easy, move to the{' '}
            <a href={`${ACE_PATH}practice-test/`} className="link">
              practice test
            </a>{' '}
            and set it to Hard, where the questions are job scenarios.
          </p>
          <p>
            Cards are condensed, so check the ones that carry numbers against the source. Signal
            words follow EPA&rsquo;s acute toxicity categories: DANGER for Category I, WARNING for
            II, CAUTION for III, and no signal word required for IV, with POISON and the skull and
            crossbones added only when Category I comes from oral, dermal or inhalation toxicity.
            For infested food, Purdue and Minnesota Extension give 130&deg;F for at least 30
            minutes, or 0&deg;F for at least four days. The{' '}
            <a href={deckPath('ACE_Stored_Product_Dossier.pdf')} className="link">
              Stored Product Dossier
            </a>{' '}
            and{' '}
            <a href={deckPath('Pesticide_Safety_Dossier.pdf')} className="link">
              Pesticide Safety Dossier
            </a>{' '}
            pages carry the full sourced notes.
          </p>

          <h2 className="h2 mb-3 mt-10">What ESA asks before you sit the exam</h2>
          <p>
            You need {ACE_REQUIREMENTS.experienceYears} years of verifiable pest management
            experience in the United States. A degree in entomology or a related life science
            cuts that to {ACE_REQUIREMENTS.degreeExperienceYears.bachelors} years after a
            bachelor&rsquo;s, {ACE_REQUIREMENTS.degreeExperienceYears.masters} after a
            master&rsquo;s or {ACE_REQUIREMENTS.degreeExperienceYears.phd} after a PhD. You also
            need a current applicator license that lets you apply in the urban, industrial or
            structural category without supervision, {ACE_REQUIREMENTS.referenceLetters}{' '}
            professional reference letters, and agreement to ESA&rsquo;s Code of Ethics. Once
            certified, you renew every {ACE_REQUIREMENTS.renewalYears} years with at least{' '}
            {ACE_REQUIREMENTS.renewalCeus} CEUs and no retest. Check the details on{' '}
            <Out href={ESA_URLS.eligibility}>ESA&rsquo;s eligibility page</Out> before you apply.
          </p>
        </div>

        <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[44ch] text-sm text-ink2">
            Want a term added to the deck? Suggest it in the Discord study group.
          </p>
          <DiscordButton variant="ghost">Suggest a card</DiscordButton>
        </div>

        <h2 className="h2 mb-3 mt-10">Sources</h2>
        <ul className="space-y-1.5 text-sm">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <Out href={s.url}>{s.label}</Out>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
