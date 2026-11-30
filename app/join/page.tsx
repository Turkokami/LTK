import type { Metadata } from 'next';
import { PhotoStrip } from '@/components/ui/PhotoStrip';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { LabelBlock } from '@/components/label/LabelBlock';
import { site } from '@/lib/site.config';
import { DiscordButton, DiscordChannels } from '@/components/community/Discord';
import { ConnectQr } from '@/components/community/ConnectQr';
import { DISCIPLINES } from '@/lib/content/disciplines';

export const metadata: Metadata = pageMeta({
  title: `Join ${site.shortName}: free, and open to the whole trade`,
  description: `${site.shortName} is a free Discord for people in pest control: techs, managers, owners, entomologists, sales reps and office staff. No licence check, just an open invite.`,
  path: '/join/',
});

/**
 * Discord's own help page on joining a server with an invite link (opened 2026-11-30). It says:
 * "If you have a server invite link, press the Join a Server button, paste the link, and press
 * Join Server." Cited for step 2 below; nothing else about Discord's flow is claimed.
 */
const DISCORD_HELP_JOIN = 'https://support.discord.com/hc/en-us/articles/360034842871-How-do-I-join-a-Server';

/**
 * Funnel 1 of 3: practitioners. Keep the other two funnels out of this page entirely.
 * Facts are from the owner questionnaire (2026-09-29): open public invite, no verification
 * ("people interested in pest control wanting to join is fine"), roles picked by the mod team
 * or owner. There is no licence verification — do not reintroduce one on this page.
 *
 * Other sources: what runs in the Discord and in person (/community/events/), the channel list
 * (site.discord.channels), Discord sign-in scope (/about/privacy/), Academy scope (hubs.ts),
 * sixteen fields (hubs.ts, /fields/), "not an accredited body" (/about/), state pages' "Tell us
 * what changed" action pointing here (lib/content/conversion.ts).
 */
export default function JoinPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Join', href: '/join/' },
  ];
  const graph = buildGraph({ path: '/join/', crumbs });
  const c = site.community;

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="shell grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow mb-3">Membership</p>
          <h1 className="display mb-6 max-w-[15ch]">Free, and one click away.</h1>
          <p className="prose-bulletin">
            {site.shortName} lives in the {site.discord.name}. Joining is an open invite: no
            application, no licence check, no fee. It&rsquo;s built for people who work in pest
            control, and anyone seriously interested in getting into the trade is welcome too.
          </p>
          <p className="prose-bulletin">
            {c.difference} Bug ID, treatment talk, gear reviews and job leads happen alongside game
            nights, podcasts and meetups.
          </p>

          <div className="card mt-8 p-6">
            <p className="eyebrow mb-2">
              {c.members} members &middot; {c.membersAsOf}
            </p>
            <p className="h3 mb-2">Pull up a chair.</p>
            <p className="mb-5 text-sm leading-relaxed text-ink2">
              Say hi, post the bug you can&rsquo;t place, or lurk for a week. Read the handbook in
              the Discord first. It&rsquo;s short.
            </p>
            <DiscordButton>Join the Discord</DiscordButton>
          </div>
        </div>

        <LabelBlock
          title="Who you'll find in there"
          signal="field"
          specs={[
            { label: 'In the room', value: 'Technicians, managers, owners, entomologists, sales reps and office staff' },
            { label: 'Experience', value: 'A real mix, from first-year techs to veterans' },
            { label: 'Also welcome', value: 'People getting into the trade' },
            { label: 'Busiest', value: 'Weekday working hours' },
            { label: 'Roles', value: 'Members, mods and admins; mods are picked by the mod team or the owner' },
            { label: 'Cost', value: 'Free' },
          ]}
        >
          Competitors share the room. It&rsquo;s an informal hangout for professionals, and it
          works. See the{' '}
          <a href="/about/code-of-conduct/" className="text-field underline underline-offset-2">
            house rules
          </a>{' '}
          and{' '}
          <a href="/community/events/" className="text-field underline underline-offset-2">
            what&rsquo;s on
          </a>
          .
        </LabelBlock>
      </div>

      <div className="shell pb-16">
        <section className="mt-14" aria-labelledby="inside">
          <h2 id="inside" className="h2 mb-2">
            What&rsquo;s inside
          </h2>
          <p className="mb-5 max-w-[62ch] text-ink2">
            The server is split into channels so a question reaches the people who can answer it.
            These are the main ones.
          </p>
          <DiscordChannels />
          <p className="mt-6 max-w-[62ch] text-ink2">
            Beyond the channels there are game nights ({site.shortName} started as a video game
            group), the {site.championship.name} on a different game each time, sessions with
            entomologists and other specialists, and{' '}
            <a href="/community/podcast/" className="link">
              the podcast
            </a>
            . In person, members turn up at quarterly meetups, at trade shows including PestWorld,
            and at job fairs and career days. The schedule lives in the Discord, and{' '}
            <a href="/community/events/" className="link">
              what&rsquo;s on
            </a>{' '}
            has the overview.
          </p>
        </section>

        <section className="mt-14 max-w-measure" aria-labelledby="steps">
          <h2 id="steps" className="h2 mb-4">
            What happens when you click Join
          </h2>
          <ol className="prose-bulletin list-decimal space-y-3 pl-5">
            <li>
              The button opens the {site.discord.name} invite in a new tab, so you keep your place
              on this page.
            </li>
            <li>
              Accept the invite with your Discord account. Already in the Discord app? Press Join a
              Server, paste the invite link (<span className="mono">{site.discord.invite}</span>)
              and press Join Server, the way{' '}
              <a href={DISCORD_HELP_JOIN} target="_blank" rel="noopener noreferrer">
                Discord&rsquo;s own help page
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              describes it.
            </li>
            <li>
              Read the handbook. It&rsquo;s the rule of record and it&rsquo;s short. The{' '}
              <a href="/about/code-of-conduct/">house rules</a> page has the plain-language
              version, including the one hard line: the label is the law.
            </li>
            <li>
              Say hi, post the bug you can&rsquo;t place, or lurk for a week. Nobody reviews an
              application, checks your licence or sends you a bill. New people join as members;
              mods are picked by the mod team or the owner.
            </li>
            <li>
              Optional: sign in to this site with Discord so your{' '}
              <a href="/arena/agent/">Agent file</a> (XP, rank and achievements) and game scores
              follow you between devices. Sign-in asks Discord only for your basic profile and
              whether you&rsquo;re in the {site.shortName} server. It never sees your email,
              password or messages. The <a href="/about/privacy/">privacy policy</a> has the
              details.
            </li>
          </ol>
        </section>

        <section className="prose-bulletin mt-14" aria-labelledby="who">
          <h2 id="who" className="h2 mb-3">
            Who it&rsquo;s for
          </h2>
          <p>
            Anyone who works in pest control. Technicians from their first year to veterans,
            managers, owner-operators, entomologists, sales reps and office staff are all in there.
            People seriously interested in getting into the trade are welcome too, students
            included, and rookie questions have a home. Members also go to job fairs and career
            days to talk with people deciding whether to get into pest control, so if you met one
            there, this is where they hang out.
          </p>
          <p>
            The trade is bigger than general pest. The <a href="/fields/">fields guide</a> covers{' '}
            {DISCIPLINES.length} fields, from termite and wildlife work to exclusion, insulation and K9
            detection, and each one points back to the people doing that job in the Discord.
          </p>

          <h2 className="h2 mb-3 mt-10">Studying for a licence?</h2>
          <p>
            The Academy here has <a href="/academy/ace/">ACE exam prep</a> with practice tests and
            flashcards, plus <a href="/academy/licensing/">licensing</a> and{' '}
            <a href="/academy/ceu/">CEU</a> pages for every state, sourced to each state&rsquo;s
            agency, its rules or its land-grant pesticide safety program. In the Discord, the Group
            training channel runs study groups for the licensing exam.
          </p>

          <h2 className="h2 mb-3 mt-10">What joining doesn&rsquo;t do</h2>
          <p>
            Joining doesn&rsquo;t make you anything official. {site.shortName} is an informal
            community of people in the trade. It isn&rsquo;t an accredited body, a certifying
            organisation or a trade association, so membership isn&rsquo;t a credential and
            doesn&rsquo;t stand in for your state licence or the continuing education that keeps
            it current.
          </p>

          <h2 className="h2 mb-3 mt-10">Spotted a rule change?</h2>
          <p>
            The state licensing and CEU pages on this site send rule-change reports here. If your
            state changed a rule and our page hasn&rsquo;t caught up, join and post it in the
            Discord with a link to the agency notice or the rule text. We check it against that
            source before the page changes, and the fix goes in with a dated note.
          </p>
        </section>

        <PhotoStrip
          eyebrow="What you’re joining"
          title="Game nights, meetups and the crew"
          srcs={['/gallery/pestworld-2025-ltk-house.webp', '/gallery/squad-vs-mosquitoes.webp', '/gallery/ltk-diver-meme.webp', '/gallery/merch-tumbler.webp']}
          className="mt-14"
        />

        <h2 className="h2 mb-2 mt-14">On your phone? Scan to join</h2>
        <p className="mb-5 max-w-[60ch] text-ink2">
          The Discord is where {site.shortName} lives. The Facebook group, YouTube channel and
          merch shop are the other ways in.
        </p>
        <ConnectQr />
      </div>
    </>
  );
}
