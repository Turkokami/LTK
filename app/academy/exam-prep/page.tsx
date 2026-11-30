import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { DiscordButton } from '@/components/community/Discord';
import { EXAM_CATEGORIES, EXAM_PREP_PATH } from '@/lib/content/exam-prep';
import { ACE_MODULES, ACE_PATH, ALL_QUESTIONS, getAceModule, type AceModule } from '@/lib/content/ace';
import { abs } from '@/lib/site.config';
import { EDITOR } from '@/lib/content/editorial';

export const metadata: Metadata = pageMeta({
  title: 'Pest control licence exam prep by category',
  description:
    'Study for your pest control licence exam by category: general pest, termite, fumigation, mosquito and lawn, with free practice tests and study groups.',
  path: EXAM_PREP_PATH,
});

/**
 * Hub copy rules (lib/content/exam-prep.ts): no pass marks, question counts or fees here. Those
 * live on the state licensing pages, sourced to the agency. The core list quotes 40 CFR 171.103
 * and the five-state notes come from the verified state records and the agency exam pages in
 * SOURCES, opened on UPDATED_ON.
 */
const UPDATED_ON = '2026-11-30';

/** 40 CFR 171.103(c): the core competency areas every commercial applicator exam must address. */
const CORE_AREAS = [
  'Label and labeling comprehension',
  'Safety',
  'Environment',
  'Pests',
  'Pesticides',
  'Equipment',
  'Application methods',
  'Laws and regulations',
  'Responsibilities of supervisors of noncertified applicators',
  'Professionalism, including stewardship and chemical security',
];

const STATE_EXAMS: { slug: string; name: string; body: string }[] = [
  {
    slug: 'texas',
    name: 'Texas',
    body: 'A technician sits one exam per category trained. A certified applicator adds the General Standards exam on top of a category exam. TDA has to prequalify you before Metro Institute will book you.',
  },
  {
    slug: 'washington',
    name: 'Washington',
    body: 'A Laws and Safety exam plus an exam in every category the work needs, given by WSDA on paper or computer.',
  },
  {
    slug: 'south-carolina',
    name: 'South Carolina',
    body: 'A Core exam plus a category exam, and the results stay valid for five years from the date you sat them.',
  },
  {
    slug: 'florida',
    name: 'Florida',
    body: 'The FDACS certified operator exam, per category, and you have to qualify to sit it: three years as a service employee of a licensee in that category, at least one of them in Florida, or a relevant degree plus a year of Florida experience.',
  },
  {
    slug: 'california',
    name: 'California',
    body: 'The Board lists no separate core exam: one exam for Applicator, and one per branch for Field Representative and Operator, each booked through PSI.',
  },
];

const SOURCES: { label: string; url: string }[] = [
  { label: '40 CFR 171.103: Standards for certification of commercial applicators (Cornell LII)', url: 'https://www.law.cornell.edu/cfr/text/40/171.103' },
  {
    label: 'TDA SPCS: Exams',
    url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Exams',
  },
  { label: 'SPCB: Exams and suggested study material', url: 'https://www.pestboard.ca.gov/exam/index.shtml' },
];

export default function ExamPrepIndexPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy/' },
    { name: 'Exam prep', href: EXAM_PREP_PATH },
  ];
  const coreModules = ['toxicology-safety-laws', 'ipm-principles', 'biology-morphology']
    .map(getAceModule)
    .filter(Boolean) as AceModule[];
  const graph = buildGraph({
    path: EXAM_PREP_PATH,
    pageType: 'CollectionPage',
    crumbs,
    primary: [
      {
        '@type': 'ItemList',
        '@id': `${abs(EXAM_PREP_PATH)}#categories`,
        name: 'Pest control licence exam prep by category',
        numberOfItems: EXAM_CATEGORIES.length,
        itemListElement: EXAM_CATEGORIES.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${c.name} exam prep`,
          url: abs(`${EXAM_PREP_PATH}${c.slug}/`),
        })),
      },
    ],
  });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-8">
        <p className="eyebrow mb-3">Academy &middot; Exam prep</p>
        <h1 className="display mb-6 max-w-[16ch]">Pass the category exam.</h1>

        <div className="mb-12 max-w-[52rem]">
          <QuickAnswer
            question="How do you study for a pest control licence exam?"
            answer={
              <>
                Find out which categories your state licenses and what each exam covers, then study
                category by category: pest identification and biology, the label and pesticide
                safety, and the control methods for that category. Finish with timed practice
                questions, and check the exam outline on your state agency&rsquo;s site first.
              </>
            }
            fact="Under 40 CFR 171.103, a commercial applicator’s certification exam must cover ten core competency areas plus the standards for each category sought, and it must be proctored."
            verifiedOn={UPDATED_ON}
            stampLabel="Updated"
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <section aria-labelledby="built" className="mb-14 max-w-[62rem]">
          <h2 id="built" className="h2 mb-3">
            How a licence exam is built
          </h2>
          <div className="prose-bulletin">
            <p>
              The federal rule for certifying restricted-use applicators sets the shape many state
              exams follow, Texas, Washington and South Carolina among them: a core exam that
              every certified applicator sits, then a separate exam for each category you want. Under{' '}
              <a href="https://www.law.cornell.edu/cfr/text/40/171.103" target="_blank" rel="noopener noreferrer">
                40 CFR 171.103
              </a>
              , the core has to address these ten areas:
            </p>
          </div>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {CORE_AREAS.map((a, i) => (
              <li key={a} className="card flex gap-3 p-3 text-[0.9375rem] text-ink">
                <span aria-hidden="true" className="mono shrink-0 text-blood">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{a}</span>
              </li>
            ))}
          </ol>
          <p className="prose-bulletin mt-5">
            Read the list for where the marks sit. Two of the ten areas are pests and pesticides.
            The other eight cover the label, safety, the environment, equipment, application
            methods, the law, supervising noncertified applicators and professionalism. That is the
            material easiest to under-study, because on the route it reads like paperwork.
          </p>
        </section>

        <section aria-labelledby="five" className="mb-14 max-w-[62rem]">
          <h2 id="five" className="h2 mb-2">
            What the first exam looks like in five states
          </h2>
          <p className="mb-5 max-w-[62ch] text-ink2">
            Pass marks and fees sit on each state&rsquo;s licensing page, sourced to the agency.
            The structure is what changes how you study.
          </p>
          <dl className="space-y-3">
            {STATE_EXAMS.map((s) => (
              <div key={s.slug} className="card p-4">
                <dt className="font-semibold text-ink">
                  <a href={`/academy/licensing/${s.slug}/`} className="link">
                    {s.name}
                  </a>
                </dt>
                <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink2">{s.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="order" className="mb-14 max-w-[62rem]">
          <h2 id="order" className="h2 mb-3">
            A study order that works
          </h2>
          <ol className="prose-bulletin list-decimal space-y-3 pl-6">
            <li>
              <strong>Get the agency&rsquo;s own outline before anything else.</strong> Some agencies
              publish one per exam; California&rsquo;s Board posts a suggested study list for the
              Applicator exam and for each branch at Field Representative and Operator level. Your
              state&rsquo;s licensing page names the agency, and its CEU page links the agency site.
            </li>
            <li>
              <strong>Do the core next.</strong> Our free study modules cover the science that
              overlaps it:{' '}
              {coreModules.map((m, i) => (
                <span key={m.slug}>
                  {i > 0 ? (i === coreModules.length - 1 ? ' and ' : ', ') : null}
                  <a href={`${ACE_PATH}${m.slug}/`}>
                    Module {m.n}, {m.name}
                  </a>
                </span>
              ))}
              . They were written for the ACE exam, so they do not teach your state&rsquo;s laws and
              rules. Read those from the agency.
            </li>
            <li>
              <strong>Then work your category.</strong> Each category page below lists what to drill
              and pairs the study modules that fit it.
            </li>
            <li>
              <strong>Drill against the clock.</strong> The{' '}
              <a href={`${ACE_PATH}practice-test/`}>practice test</a> draws on {ALL_QUESTIONS.length}{' '}
              questions across {ACE_MODULES.length} modules, filters by module and difficulty, and
              runs untimed or against the clock. The <a href={`${ACE_PATH}flashcards/`}>flashcards</a>{' '}
              and the 60-second <a href="/arena/games/speed-round/">Speed Round</a> are for the
              five spare minutes between stops.
            </li>
            <li>
              <strong>Take your misses to the study group.</strong> A wrong answer you can&rsquo;t
              explain is worth more of your time than ten you got right.
            </li>
          </ol>
        </section>

        <h2 className="h2 mb-4">Pick your category</h2>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {EXAM_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <a href={`${EXAM_PREP_PATH}${c.slug}/`} className="card group flex h-full flex-col p-6">
                <span className="h3 mb-2 group-hover:text-blood">{c.name}</span>
                <span className="mb-4 text-sm leading-relaxed text-ink2">{c.blurb}</span>
                <span className="mono mt-auto text-ink3">{c.aceModules.length} study modules paired</span>
              </a>
            </li>
          ))}
        </ul>

        <section aria-labelledby="booking" className="mt-14 max-w-[62rem]">
          <h2 id="booking" className="h2 mb-3">
            Before you book
          </h2>
          <p className="prose-bulletin">
            Booking is a state process, and in both of these states the agency clears you before
            the testing company will schedule you. In Texas you register with Metro Institute only after TDA
            has prequalified you and mailed an Examination Eligibility Letter. In California the
            Board passes your eligibility to PSI, and you then have six months to sit the exam
            before the application lapses. Get the paperwork moving while you study, not after.
          </p>
        </section>

        <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[48ch] text-sm text-ink2">
            <span className="font-semibold text-ink">Going for the ACE instead?</span> The full study
            track, practice test and flashcards are in{' '}
            <a href={ACE_PATH} className="link">
              ACE Prep
            </a>
            .
          </p>
          <DiscordButton variant="ghost">Find a study group</DiscordButton>
        </div>

        <section aria-labelledby="sources" className="mt-12">
          <h2 id="sources" className="h2 mb-3">
            Sources
          </h2>
          <ul className="space-y-1.5 text-sm">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} className="link" target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ink3">
            Opened on 30 November 2026. The Washington, South Carolina and Florida notes come from
            those states&rsquo; verified records, each sourced on its licensing page.
          </p>
        </section>
      </div>
    </>
  );
}
