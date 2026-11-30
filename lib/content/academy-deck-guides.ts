/**
 * academy-deck-guides.ts: per-deck study notes for /academy/ace/decks/:deck/.
 *
 * Guides are keyed by deck slug in DECK_GUIDES (below, plus academy-deck-guides-a.ts and -b.ts),
 * and the deck template renders one only when its deck has it. Never write a guide that would read the same on
 * every deck: each one is specific to its deck's subject and sourced to a primary authority.
 *
 * The deck PDFs themselves are image-only, so a guide describes the subject and the paired
 * study module (lib/content/ace/study-guide.ts), not what is printed on individual slides.
 */

import { DECK_GUIDES_A } from './academy-deck-guides-a';
import { DECK_GUIDES_B } from './academy-deck-guides-b';

export interface DeckGuideItem {
  term: string;
  body: string;
}

export interface DeckGuideSection {
  heading: string;
  paragraphs?: string[];
  items?: DeckGuideItem[];
}

export interface DeckGuide {
  /** 140 to 160 characters. Replaces the generic deck description when present. */
  metaDescription: string;
  /** QuickAnswer H2: the target question, verbatim. */
  question: string;
  /** 40 to 60 words, standalone. */
  answer: string;
  /** One hard fact from a primary source. */
  fact: string;
  /** ISO date the sources were last opened. Stamped "Updated" (ACE study material). */
  updatedOn: string;
  sections: DeckGuideSection[];
  related: { label: string; href: string }[];
  sources: { label: string; url: string }[];
}

/**
 * WDI Inspector Blueprint. Sources opened 2026-11-30:
 *   NPMA "Suggested Guidelines for Completing the NPMA-33", version 1.3, revised 2019.08.13.
 *   NPMA Wood Destroying Organism Attachment (2019).
 * Module 11 facts (frass, exit holes, castes) come from lib/content/ace/study-guide.ts.
 */
export const WDI_INSPECTOR_GUIDE: DeckGuide = {
  metaDescription:
    'What an NPMA-33 wood destroying insect report covers, section by section, and how ACE Module 11 termite, beetle and carpenter ant ID maps onto the form.',
  question: 'What does an NPMA-33 wood destroying insect report cover?',
  answer:
    'The NPMA-33 records visible evidence of wood destroying insects in, on or under a structure on the day of inspection. For the form, that means termites, carpenter ants, carpenter bees and reinfesting wood-boring beetles. The inspector reports live insects, other evidence or visible damage, recommends treatment where the guideline calls for it, and lists obstructed or inaccessible areas.',
  fact: 'NPMA’s completion guideline (version 1.3, August 2019) says Form NPMA-33 must be used for any HUD/VA-guaranteed property transaction, and that the report states it is not a structural damage report.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'What each section of the form asks for',
      paragraphs: [
        'Five numbered sections plus the signatures. A finding written without a location does not meet NPMA’s guideline, so know what each part expects before you are in the crawlspace.',
      ],
      items: [
        {
          term: 'Section I: general information',
          body: 'Every box gets filled. That includes the company’s pest control business licence number, or “not required” in a state that issues none, every date the property was inspected, and your own state certification or licence number. The person ordering the inspection says which structures are in scope, for example the house and a detached garage.',
        },
        {
          term: 'Section II: inspection findings',
          body: 'Box A is no visible evidence, past or present. Box B is any visible evidence, whatever its age or extent, and at least one of three boxes under it must be checked with a description and location: live insects; dead insects, insect parts, frass, shelter tubes, exit holes or staining; or visible damage. Findings are limited to the structure. An attached deck counts as part of it. Adjacent mulch, landscape timbers, stumps and woodpiles do not belong in this section.',
        },
        {
          term: 'Section III: recommendations',
          body: 'You do not need to see live insects to recommend treatment. Live termites in, on or under the structure call for a treatment or corrective action recommendation. With subterranean termites, so does a previously treated structure that shows evidence of infestation, unless it is under warranty or a service agreement with a licensed pest control company.',
        },
        {
          term: 'Section IV: obstructions and inaccessible areas',
          body: 'Typical areas are listed with a numbered key on the right side of the form. Check the area and enter the key numbers, write a description on the line, or do both.',
        },
        {
          term: 'Section V: comments and attachments',
          body: 'Documentation of previous treatment, photographs or diagrams. Service agreement details should include the expiration date, and every attachment gets listed here.',
        },
        {
          term: 'Signatures',
          body: 'Buyer and seller must sign and date the report, but getting those signatures is not the inspector’s job. The seller’s signature says pertinent property history has been disclosed. The buyer’s says they received a copy.',
        },
      ],
    },
    {
      heading: 'What the report is not',
      paragraphs: [
        'It is not a structural damage report, and the form says so in plain words. The guideline tells you to probe or sound readily accessible wood members, then says just as plainly that the inspector is not a damage expert. If your company offers damage evaluation or repair, that goes on a separate contract attached to the report.',
        'Wood decay fungi and moisture are not on the NPMA-33 at all. NPMA publishes a separate Wood Destroying Organism attachment for them, based on a visual inspection of the readily accessible areas of the crawlspace or basement, with a line for evidence of excessive moisture conditions in wood. HUD and VA do not require that attachment nationally. Some states and areas do.',
      ],
    },
    {
      heading: 'Where Module 11 lines up with the form',
      paragraphs: [
        'This deck goes with ACE Module 11, Wood Destroying Insects. The module is written for the exam, but much of what it drills is what Section II asks you to write down.',
      ],
      items: [
        {
          term: 'Live insects (II.B.1)',
          body: 'The module says a termite ID needs soldiers or swarmers, not workers alone. Know the ant-or-termite split without thinking about it: waist, antennae and wing pairs.',
        },
        {
          term: 'Frass, tubes and exit holes (II.B.2)',
          body: 'Drywood termites leave hard, dry, six-sided pellets. True powderpost beetles leave fine, silky frass and small round holes, in hardwood only. Carpenter ant frass carries insect parts and pupal cases, which termite frass does not.',
        },
        {
          term: 'Reinfesting beetles',
          body: 'The form names reinfesting wood-boring beetles specifically, so exit hole size, frass texture and wood type matter on the job and not only on the test. The module notes that false powderpost beetles tend not to reinfest.',
        },
        {
          term: 'Carpenter bees',
          body: 'They are one of the four insect groups the NPMA-33 covers, and Module 11 does not cover them. Study them on their own before you sign reports.',
        },
        {
          term: 'Moisture',
          body: 'Module 11 says carpenter ants in a structure almost always mean a moisture problem. The NPMA-33 has no moisture box; moisture shows up only on the separate WDO attachment.',
        },
      ],
    },
    {
      heading: 'State rules come first',
      paragraphs: [
        'The NPMA-33 does not preempt state requirements for inspection and reporting. Where a state prescribes inspection procedures, those are followed, and where a state requires its own approved form and excludes all others, the state form is the one you use. Several states also regulate who may sign a WDI or WDO report, because a real estate closing rests on it. Check your state’s termite or wood-destroying category before you put your licence number on one.',
      ],
    },
  ],
  related: [
    { label: 'Termite and WDO exam prep', href: '/academy/exam-prep/termite-wdo/' },
    { label: 'Termite and wood-destroying organisms field guide', href: '/fields/termite-wdo/' },
    { label: 'Termite and WDI field photos', href: '/academy/pest-id/termites-wdo/' },
    { label: 'State licensing categories', href: '/academy/licensing/' },
  ],
  sources: [
    {
      label: 'NPMA: Suggested guidelines for completing the NPMA-33 WDI inspection report (version 1.3, revised August 2019)',
      url: 'https://www.npmapestworld.org/media/mxdpkryi/final-suggested-guideline-for-completing-the-npma-33-rev-2019_08_12.pdf',
    },
    {
      label: 'NPMA: Wood Destroying Organism attachment to Form NPMA-33 (2019)',
      url: 'https://www.npmapestworld.org/media/phbo5s5o/npma-wdo-attachment-rev2019_05_21.pdf',
    },
  ],
};

/** Guides keyed by deck slug (deckSlug(file)). Kept out of SLIDE_DECKS so the header's client bundle never carries them. */
export const DECK_GUIDES: Record<string, DeckGuide> = {
  'wdi-inspector-blueprint': WDI_INSPECTOR_GUIDE,
  ...DECK_GUIDES_A,
  ...DECK_GUIDES_B,
};
