import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { DiscordButton } from '@/components/community/Discord';
import { site } from '@/lib/site.config';

export const metadata: Metadata = pageMeta({
  title: 'House rules',
  description: `How the ${site.shortName} Discord actually runs: the written handbook, who moderates, what gets someone removed, the line on off-label advice and how to report a problem.`,
  path: '/about/code-of-conduct/',
});

/**
 * Summarises how LTK actually operates, from the owner questionnaire (2026-09-29, Section 8).
 * The handbook in the Discord is the rule of record; this page must never contradict it or
 * invent process (named moderators, appeal boards, licence checks) that LTK does not run.
 * Moderators are not named publicly — owner boundary.
 *
 * Everything below explains the existing rules; it adds none. Examples illustrate where an
 * existing line falls. Reporting routes are ones that exist: a moderator in the Discord, the
 * contact page, the privacy policy (moderators can remove leaderboard names; data deletion via a
 * moderator) and the owner on LinkedIn (/about/privacy/). The "real-world harm" line is from
 * docs/CONTENT.md; the privacy detail is from lib/content/community.ts and /about/press/.
 */
export default function CodeOfConductPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Trust', href: '/about/' },
    { name: 'House rules', href: '/about/code-of-conduct/' },
  ];
  const graph = buildGraph({ path: '/about/code-of-conduct/', pageType: 'AboutPage', crumbs });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell datasheet pb-16">
        <article>
          <p className="eyebrow mb-3">Trust</p>
          <h1 className="display mb-6 max-w-[13ch]">House rules</h1>

          <p className="prose-bulletin">
            {site.shortName} is an informal hangout full of professionals, competitors included.
            The rules are written down in {site.community.rulesLiveIn}, and that handbook is the
            one that counts. This page is the plain-language version: each rule, why it exists, and
            a few examples of where the line falls. If this page and the handbook ever disagree,
            go by the handbook.
          </p>

          <LabelBlock
            title="Unsafe or off-label advice"
            signal="danger"
            meta="Called out, removed if needed"
            className="mt-8"
          >
            Advice that could be unsafe or illegal, such as off-label use or unlicensed work, gets
            called out, and removed when it needs to be. The label is the law. Someone acting on
            bad advice can lose their licence or hurt somebody.
          </LabelBlock>

          <div className="prose-bulletin mt-8">
            <h2 className="h2 mt-10 mb-3">Why the label line is the hard one</h2>
            <p>
              The techs and owners in the room work under licences that can be taken away. A wrong
              dilution rate posted in a chat is a real-world harm, not a content problem: somebody
              reads it at the end of a long day and mixes a tank. So when advice drifts off the
              label, someone says so, and if it&rsquo;s dangerous enough it comes down.
            </p>
            <p>
              The kind of thing that gets called out: mixing above the label rate because &ldquo;it
              works better,&rdquo; using a product on a site or a pest the label doesn&rsquo;t
              list, or walking someone through work their licence doesn&rsquo;t cover. Asking
              whether something is on-label is always fine. That&rsquo;s a big part of what the
              room is for.
            </p>

            <h2 className="h2 mt-10 mb-3">Who moderates</h2>
            <p>
              The owner, the admins and the mods. They&rsquo;re working pros who put real hours
              into it on top of their day jobs. Mods are picked by the mod team or the owner.
              Moderators aren&rsquo;t named on this site, so if you need one, find them in the
              Discord.
            </p>

            <h2 className="h2 mt-10 mb-3">Disagreements</h2>
            <p>
              Technical arguments are welcome. Debate it and talk it through. Two techs going back
              and forth on bait versus a spray for a German roach account is the room doing its
              job. If it turns personal, the people involved get separated, and a reprimand follows
              if it keeps going. Argue with the idea, not the person, and nobody has to step in.
            </p>

            <h2 className="h2 mt-10 mb-3">Selling, recruiting and self-promotion</h2>
            <p>
              Industry-related only. A rep posting about a new bait station, or a software company
              answering questions about its own product, is industry-related. A pitch with no tie
              to pest control isn&rsquo;t. Job posts go in the job board channel, so people looking
              for work know where to look and shop talk stays shop talk. Job leads shared in the
              Discord also show up on this site&rsquo;s <a href="/trade/jobs/">jobs pages</a>.
            </p>

            <h2 className="h2 mt-10 mb-3">Competitors share the room</h2>
            <p>
              Competitors are welcome. That&rsquo;s the point of {site.shortName}:{' '}
              {site.community.difference.charAt(0).toLowerCase() + site.community.difference.slice(1)}{' '}
              Owners and managers compare
              real numbers in the business channel. That only works if it stays civil between
              people who also compete for the same customers.
            </p>

            <h2 className="h2 mt-10 mb-3">What gets someone removed</h2>
            <p>
              Illicit, illegal, or overtly controversial behaviour. It has happened, rarely.
              Removal is for that kind of conduct. A bad take or a heated argument is handled the
              ways described above.
            </p>

            <h2 className="h2 mt-10 mb-3">Privacy</h2>
            <p>
              What gets said in the Discord stays there. This site never quotes Discord
              conversations word for word, and never names a member unless they&rsquo;ve chosen to
              be named. When something from the Discord shows up here, like a crew pick or a pay
              report, it is paraphrased and credited to a role such as &ldquo;{site.shortName}{' '}
              member,&rdquo; never a handle. {site.shortName} also doesn&rsquo;t give journalists member contact
              details. People talk openly in there about pay and pricing, and they should be able
              to keep doing that.
            </p>

            <h2 className="h2 mt-10 mb-3">How to report a problem</h2>
            <p>
              In the Discord, message a moderator or an admin. Say what happened, which channel,
              and roughly when. If it&rsquo;s advice you think is unsafe, say what&rsquo;s wrong
              with it and point to the label or the rule.
            </p>
            <p>
              For something on this website, like a wrong figure or a photo, use the{' '}
              <a href="/about/contact/">contact page</a>. Moderators can remove a name from a
              leaderboard, and the <a href="/about/privacy/">privacy policy</a> explains how to have
              your data deleted. Questions about how {site.shortName} is run can also go to{' '}
              {site.founder.name}, who owns it,{' '}
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
                on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </div>

          <div className="mt-10">
            <DiscordButton>Read the handbook in the Discord</DiscordButton>
          </div>
        </article>

        <aside className="space-y-6 pt-10">
          <LabelBlock
            title="At a glance"
            signal="warning"
            specs={[
              { label: 'Rules of record', value: 'The handbook in the Discord' },
              { label: 'Moderators', value: 'Owner, admins and mods' },
              { label: 'Unsafe advice', value: 'Called out, removed if needed' },
              { label: 'Arguments', value: 'Technical, yes; personal, separated' },
              { label: 'Promotion', value: 'Industry-related only' },
              { label: 'Job posts', value: 'The job board channel' },
              { label: 'Competitors', value: 'Welcome' },
              { label: 'Report a problem', value: 'A moderator or admin in the Discord' },
            ]}
          />
        </aside>
      </div>
    </>
  );
}
