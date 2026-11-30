import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { DiscordButton } from '@/components/community/Discord';
import { site } from '@/lib/site.config';

export const metadata: Metadata = pageMeta({
  title: `Contact ${site.shortName}: who to message for what`,
  description: `Who to message at ${site.shortName} for community questions, sponsorship, press, investor interest, corrections and data requests, and what to put in the message.`,
  path: '/about/contact/',
});

/**
 * Every route on this page is a channel that exists in lib/site.config.ts: the Discord invite,
 * the LinkedIn profile (which reaches the owner, per /partners/ and /about/privacy/), and the
 * contact emails once REGISTRY R-07 lands. Never add a phone number, address, response time or
 * named staff member here; none of those exist in the repo.
 *
 * Sources for the routing guidance: /partners/ (sponsors message the owner in the Discord or on
 * LinkedIn), /about/press/ (what press can and cannot get), /about/privacy/ (data deletion via a
 * moderator, removed within 30 days), /investors/thesis/ (no published projections),
 * docs/CONTENT-RESEARCH.md (never-a-source list; brand images come down on objection).
 */

function external(href: string, label: string) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function mail(email: string) {
  return (
    <a href={`mailto:${email}`} className="link">
      {email}
    </a>
  );
}

const DISCORD = site.discord.invite;
const LINKEDIN = site.social.linkedin;
const ON_LINKEDIN = `Message ${site.shortName} on LinkedIn`;

export default function ContactPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Trust', href: '/about/' },
    { name: 'Contact', href: '/about/contact/' },
  ];
  const graph = buildGraph({ path: '/about/contact/', pageType: 'ContactPage', crumbs });
  const c = site.contact;
  const hasEmail = Object.values(c).some(Boolean);
  const owner = site.founder.name;

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell max-w-measure pb-16">
        <p className="eyebrow mb-3">Trust</p>
        <h1 className="display mb-6">Contact</h1>
        <p className="prose-bulletin mb-8">
          {site.shortName} is run by working pest pros, so there is no switchboard.{' '}
          {hasEmail
            ? 'Some questions have an email address below; the rest go to the Discord or LinkedIn.'
            : `There is no ${site.shortName} email address yet.`}{' '}
          Two channels reach a person: the {site.discord.name}, where the owner, admins and mods
          are, and LinkedIn, which reaches {owner}, who owns {site.shortName}. Find your question
          below so it lands with someone who can act on it.
        </p>

        <LabelBlock
          title="Where to write"
          specs={[
            { label: 'Questions about the work', value: external(DISCORD, 'Ask in the Discord') },
            {
              label: 'Sponsorship',
              value: c.sponsorship ? (
                mail(c.sponsorship)
              ) : (
                <>
                  {external(DISCORD, 'The Discord')} or {external(LINKEDIN, 'LinkedIn')}
                </>
              ),
            },
            { label: 'Press', value: c.press ? mail(c.press) : external(LINKEDIN, ON_LINKEDIN) },
            { label: 'Investors', value: c.investors ? mail(c.investors) : external(LINKEDIN, ON_LINKEDIN) },
            { label: 'Corrections', value: external(DISCORD, 'Flag it in the Discord') },
            { label: 'Your data on this site', value: external(DISCORD, 'Ask a moderator in the Discord') },
            { label: 'Podcast guests', value: external(DISCORD, 'Pitch in the Discord') },
          ]}
        />

        <div className="prose-bulletin mt-10">
          <h2 className="h2 mb-3 mt-10">Questions about the job go to the Discord</h2>
          <p>
            Pest ID, product talk, licensing and exam questions, routing and pricing: post them in
            the {site.discord.name}, not to an inbox. The people answering are technicians,
            managers, owners, entomologists and sales reps who do this work, and a question asked
            in the open helps the next person who has it. Use the Pest ID help channel for the bug
            you can&rsquo;t place and the Group training channel if you&rsquo;re studying for a
            licence exam. Read the <a href="/about/code-of-conduct/">house rules</a> first. The
            short version: the label is the law.
          </p>
          <p>
            {site.shortName} can&rsquo;t issue, renew or verify a licence. That&rsquo;s your state
            agency, and each <a href="/academy/licensing/">state licensing page</a> names it.
          </p>

          <h2 className="h2 mb-3 mt-10">Sponsors and partners</h2>
          <p>
            Companies back {site.shortName}&rsquo;s tournaments, fantasy seasons and giveaways. To
            talk about it, message {owner} in the Discord or on LinkedIn. Say who you are and which
            company, what you&rsquo;d like to back, and any date you&rsquo;re working toward, like a
            product launch or a trade show. The <a href="/partners/">partners page</a> shows where
            sponsor brands appear. The <a href="/about/sponsorship-policy/">sponsorship policy</a>{' '}
            spells out what money can&rsquo;t buy here, including review scores, comparisons,
            moderation outcomes and member data. Reading it before you write saves a round trip.
          </p>

          <h2 className="h2 mb-3 mt-10">Press</h2>
          <p>
            Journalists covering the trade can message {site.shortName} on LinkedIn. Include your
            outlet, the story and your deadline. The <a href="/about/press/">press page</a> lists
            what we can speak to on the record and has the logo files. Two things we won&rsquo;t
            do: hand over member contact details, or quote a member&rsquo;s post without their
            permission, even a post anyone can read.
          </p>

          <h2 className="h2 mb-3 mt-10">Investors</h2>
          <p>
            Investor questions go to LinkedIn. The <a href="/investors/thesis/">thesis</a> is
            public, so you don&rsquo;t need to ask for it. Projections are not published on this
            site. An investor who catches one invented figure is right to discount every other one,
            so the site carries the argument and leaves estimates out.
          </p>

          <h2 className="h2 mb-3 mt-10">Corrections</h2>
          <p>
            If something on this site is wrong, flag it in the Discord. Give us the page address,
            the exact line or figure, and the primary source that shows the right answer. For
            regulatory content that means the state agency, the rule text, the EPA record or the
            product label. A CEU vendor&rsquo;s page or a blog post can point us in the right
            direction, but it is never what we cite. A state rule change our page hasn&rsquo;t
            caught yet counts as a correction too. Fixes go in place with a dated note, as the{' '}
            <a href="/about/editorial-standards/">editorial standards</a> describe.
          </p>

          <h2 className="h2 mb-3 mt-10">Your data on this site</h2>
          <p>
            To have your signed-in Agent file, leaderboard entries or gear votes deleted, ask a
            moderator in the Discord. The <a href="/about/privacy/">privacy policy</a> commits to
            removing it within 30 days. Questions about the policy itself can go to a moderator or
            to {owner} on LinkedIn.
          </p>

          <h2 className="h2 mb-3 mt-10">Product images</h2>
          <p>
            Product photos on <a href="/lab/crew-picks/">crew picks</a> are the maker&rsquo;s or a
            retailer&rsquo;s own images, credited and linked. If you speak for a brand and object
            to how its image is used, message us on LinkedIn and it comes down.
          </p>

          <h2 className="h2 mb-3 mt-10">Before you write</h2>
          <p>
            The moderators and admins are working pros who put hours into {site.shortName} on top
            of their day jobs. One clear message in the right place gets further than the same
            message sent everywhere.
          </p>
        </div>

        <div className="mt-10">
          <DiscordButton>Message the crew in the Discord</DiscordButton>
        </div>
      </div>
    </>
  );
}
