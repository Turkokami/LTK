import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { AceNav } from '@/components/ace/AceNav';
import { ExamBuilder } from '@/components/ace/ExamBuilder';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { EDITOR } from '@/lib/content/editorial';
import { ACE_MODULES, ACE_PATH, ALL_QUESTIONS } from '@/lib/content/ace';
import { ACE_EXAM, ACE_FACTS_OPENED, ACE_REQUIREMENTS, ACE_SECONDS_PER_QUESTION, ESA_URLS } from '@/lib/content/academy-ace-tools';
import { site } from '@/lib/site.config';

/**
 * Full-length ACE practice test. Every question from all eleven modules, filterable by module.
 * CONVERSION CONTRACT: primary action "Grade my answers"; secondary Discord study group.
 *
 * Every count on this page is computed from ACE_MODULES / ALL_QUESTIONS, and every ESA number
 * comes from lib/content/academy-ace-tools.ts, so nothing here goes stale when questions change.
 */

const PATH = `${ACE_PATH}practice-test/`;

/** Questions per module by difficulty tag (recall = Easy, id = Medium, applied = Hard). */
const ROWS = ACE_MODULES.map((m) => ({
  n: m.n,
  name: m.name,
  slug: m.slug,
  total: m.questions.length,
  easy: m.questions.filter((q) => q.difficulty === 'recall').length,
  medium: m.questions.filter((q) => q.difficulty === 'id').length,
  hard: m.questions.filter((q) => q.difficulty === 'applied').length,
}));
const TOTALS = {
  easy: ROWS.reduce((s, r) => s + r.easy, 0),
  medium: ROWS.reduce((s, r) => s + r.medium, 0),
  hard: ROWS.reduce((s, r) => s + r.hard, 0),
};
const share = (part: number, whole: number) => (whole ? part / whole : 0);
const MOST_HARD = [...ROWS].sort((a, b) => share(b.hard, b.total) - share(a.hard, a.total))[0]!;
const MOST_EASY = [...ROWS].sort((a, b) => share(b.easy, b.total) - share(a.easy, a.total))[0]!;
const OPTION_COUNTS = [...new Set(ALL_QUESTIONS.map((q) => q.options.length))];
const OPTIONS_PER_QUESTION = OPTION_COUNTS.length === 1 ? OPTION_COUNTS[0] : null;
const MINUTES = ACE_EXAM.minutes;
const NUMBER_WORDS: Record<number, string> = { 1: 'one', 2: 'two', 3: 'three', 4: 'four' };

const SOURCES = [
  { label: 'ESA Certification: ACE exam (format, domains, scoring, retakes)', url: ESA_URLS.exam },
  { label: 'ESA Certification: ACE exam content outline (last updated July 2015)', url: ESA_URLS.outline },
  { label: 'ESA Certification: Associate Certified Entomologist (ACE)', url: ESA_URLS.program },
  { label: 'ESA Certification: ACE study resources', url: ESA_URLS.resources },
];

export const metadata: Metadata = pageMeta({
  title: 'ACE practice test: free exam questions with answers',
  description: `A free ${ALL_QUESTIONS.length}-question ACE practice test covering all 11 study modules, from insect biology to wood-destroying insects, graded instantly with explanations.`,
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

export default function PracticeTestPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy/' },
    { name: 'ACE Prep', href: ACE_PATH },
    { name: 'Practice test', href: PATH },
  ];
  const graph = buildGraph({ path: PATH, crumbs });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell pb-8">
        <p className="eyebrow mb-3">ACE Prep &middot; Practice test</p>
        <h1 className="display mb-6 max-w-[18ch]">ACE practice test</h1>
        <AceNav current="practice" />

        <div className="mb-8 max-w-[52rem]">
          <QuickAnswer
            question="How does this practice test compare with the real ACE exam?"
            answer={`The real ACE exam is ${ACE_EXAM.questions} multiple-choice and true-false questions in one sitting of three hours or less, closed book and proctored online, with a ${ACE_EXAM.passPercent}% passing score. This bank holds ${ALL_QUESTIONS.length} questions across ${ACE_MODULES.length} study modules, each graded with an explanation. A 100-question mixed test on the Timed setting is the closest rehearsal.`}
            fact={`ESA allows ${MINUTES} minutes for ${ACE_EXAM.questions} questions, which works out to ${ACE_SECONDS_PER_QUESTION} seconds per question.`}
            verifiedOn={ACE_FACTS_OPENED}
            stampLabel="Updated"
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="lede">
            {ALL_QUESTIONS.length} questions across all {ACE_MODULES.length} modules. Pick easy,
            medium or hard, one module or all of them, untimed or against the clock. You get a
            score by module and the reasoning behind every answer.
          </p>
          <DiscordButton variant="ghost">Compare scores on Discord</DiscordButton>
        </div>

        <ExamBuilder questions={ALL_QUESTIONS} modules={ACE_MODULES.map((m) => ({ n: m.n, name: m.name }))} />

        <p className="mt-8 text-sm text-ink3">
          Got one wrong and the explanation didn&rsquo;t click?{' '}
          <a href={site.discord.invite} target="_blank" rel="noopener noreferrer" className="link">
            Ask the study group in the Discord
          </a>
          .
        </p>

        <div className="prose-bulletin mt-12 max-w-[52rem]">
          <h2 className="h2 mb-3">How the questions are built</h2>
          <p>
            Each of the {ACE_MODULES.length} study modules has its own chapter of questions, and
            the test draws from all of them. Every question
            {OPTIONS_PER_QUESTION ? ` has ${OPTIONS_PER_QUESTION} answer options and` : ''} comes
            with a written explanation you see after grading. Each one also carries a difficulty
            tag. Easy questions are straight recall of terms and key facts, Medium questions ask
            you to tell lookalikes apart, and Hard questions are job scenarios: what is it, and
            what do you do? Across the bank that comes to {TOTALS.easy} Easy, {TOTALS.medium}{' '}
            Medium and {TOTALS.hard} Hard.
          </p>
          <p>
            The mix shifts a lot by module. Module {MOST_HARD.n} ({MOST_HARD.name}) has the
            largest share of Hard scenarios, {MOST_HARD.hard} of {MOST_HARD.total}, while Module{' '}
            {MOST_EASY.n} ({MOST_EASY.name}) leans hardest on recall, with {MOST_EASY.easy} of{' '}
            {MOST_EASY.total} questions tagged Easy. Check the table before you pick one module
            and one difficulty, because some combinations hold only a handful of questions.
          </p>
        </div>

        <div className="mt-6 max-w-[52rem] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left text-xs text-ink3">
              Practice questions per study module, by difficulty
            </caption>
            <thead>
              <tr className="border-b border-ruleStrong">
                <th scope="col" className="py-2 pr-4 font-semibold">Module</th>
                <th scope="col" className="py-2 pr-4 text-right font-semibold">Easy</th>
                <th scope="col" className="py-2 pr-4 text-right font-semibold">Medium</th>
                <th scope="col" className="py-2 pr-4 text-right font-semibold">Hard</th>
                <th scope="col" className="py-2 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.slug} className="border-b border-rule">
                  <th scope="row" className="py-2 pr-4 font-normal">
                    <a href={`${ACE_PATH}${r.slug}/`} className="link">
                      {r.n}. {r.name}
                    </a>
                  </th>
                  <td className="py-2 pr-4 text-right">{r.easy}</td>
                  <td className="py-2 pr-4 text-right">{r.medium}</td>
                  <td className="py-2 pr-4 text-right">{r.hard}</td>
                  <td className="py-2 text-right">{r.total}</td>
                </tr>
              ))}
              <tr className="font-semibold">
                <th scope="row" className="py-2 pr-4">All modules</th>
                <td className="py-2 pr-4 text-right">{TOTALS.easy}</td>
                <td className="py-2 pr-4 text-right">{TOTALS.medium}</td>
                <td className="py-2 pr-4 text-right">{TOTALS.hard}</td>
                <td className="py-2 text-right">{ALL_QUESTIONS.length}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="prose-bulletin mt-10 max-w-[52rem]">
          <h2 className="h2 mb-3">Setting up a test</h2>
          <p>
            Choose a difficulty, a topic, a length and a timer. Mixed takes questions from the
            three tiers in turn, so a mixed test is not all one kind. Topic is every module or a
            single one. Length is 10, 25, 50 or 100 questions, capped at what the pool holds, so a
            single module at one difficulty can give you fewer than you asked for. Untimed lets
            you take as long as you need. Timed gives one minute per question and Pressure gives
            30 seconds, both as one clock for the whole test that grades you automatically when
            it hits zero. Unanswered questions count as wrong.
          </p>
          <p>
            During the test, keys 1 to 3 pick an answer, the arrow keys move between questions
            and F flags one for review. Results show your score and time, a breakdown by
            difficulty and by module, and every question with its explanation. &ldquo;Show
            missed only&rdquo; trims the review to what you got wrong, and &ldquo;Same settings,
            new questions&rdquo; reruns the setup with a fresh draw. Your best score for each
            difficulty, topic and timer combination is saved in this browser only.
          </p>

          <h2 className="h2 mb-3 mt-10">Where it differs from the real exam</h2>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="font-semibold text-ink">Pace</dt>
              <dd className="mt-1">
                ESA&rsquo;s limit works out to {ACE_SECONDS_PER_QUESTION} seconds a question. The
                Timed setting is a little tighter at 60, so if you finish Timed runs comfortably,
                the clock should not be what stops you on exam day.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Pass mark</dt>
              <dd className="mt-1">
                The bars in your results breakdown turn green at 70%. ESA passes at{' '}
                {ACE_EXAM.passPercent}%, so aim past the green line.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Weighting</dt>
              <dd className="mt-1">
                ESA weights the exam by task domain:{' '}
                {ACE_EXAM.domains.map((d) => `${d.name} ${d.weight}%`).join(', ')}. This bank is
                organized by study module instead, so a full-bank test will not reproduce those
                weights.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Coverage</dt>
              <dd className="mt-1">
                ESA&rsquo;s content outline lists eight pest groups. The last is commensal
                non-arthropods: the house mouse, Norway and roof rats, deer mouse, pigeon, English
                sparrow, European starling and commensal bats. None of the {ACE_MODULES.length}{' '}
                modules here covers rodents, birds or bats, so study them from another source.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Format</dt>
              <dd className="mt-1">
                The real exam mixes multiple-choice and true-false questions
                {OPTIONS_PER_QUESTION ? `; every question here has ${OPTIONS_PER_QUESTION} options` : ''}.
                It is closed book, and since {ACE_EXAM.remoteProctoringFrom} ESA proctors every
                exam remotely through ProctorU.
              </dd>
            </div>
          </dl>
          <p>
            Two rules matter if a first attempt goes badly. A retake must come no sooner than{' '}
            {ACE_EXAM.retakeMinDays} days and no later than {ACE_EXAM.retakeMaxDays} days after
            the last one, and the application fee covers your first{' '}
            {NUMBER_WORDS[ACE_EXAM.includedAttempts] ?? ACE_EXAM.includedAttempts} attempts. After that each attempt costs {`$${ACE_EXAM.retakeFee}`}, or{' '}
            {`$${ACE_EXAM.retakeFeeMember}`} for ESA members. You also have to pass within one year of
            ESA accepting your application. The full rules are on{' '}
            <Out href={ESA_URLS.exam}>ESA&rsquo;s ACE exam page</Out>.
          </p>

          <h2 className="h2 mb-3 mt-10">A study plan that uses it</h2>
          <p>
            ESA recommends at least {ACE_REQUIREMENTS.minStudyHours} hours of self-study no matter
            how long you have been in the trade. Spend the early hours module by module: read the
            module, run its questions on Easy, then Medium, and save Hard for when the recall
            questions come easily. Use &ldquo;Show missed only&rdquo; after each run and go back
            to the module page for anything you missed twice. In the last weeks, switch to
            100-question Mixed tests on the Timed setting and keep going until you clear{' '}
            {ACE_EXAM.passPercent}% with time to spare. For reading beyond this site,{' '}
            <Out href={ESA_URLS.resources}>ESA&rsquo;s resources page</Out> lists its own ACE exam
            prep course, NPMA&rsquo;s exam preparation course and field guide, and reference
            texts such as Mallis and Truman&rsquo;s.
          </p>
        </div>

        <h2 className="h2 mb-3 mt-10">Sources</h2>
        <ul className="max-w-[52rem] space-y-1.5 text-sm">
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
