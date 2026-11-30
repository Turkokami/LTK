import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo/metadata';
import { buildGraph } from '@/lib/schema/graph';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DiscordButton } from '@/components/community/Discord';
import { QuickAnswer } from '@/components/ui/QuickAnswer';
import { EDITOR } from '@/lib/content/editorial';
import { AUDIT_TIP, RESOURCES } from '@/lib/content/community';
import { PEST_ID_PATH } from '@/lib/content/pest-library';
import { PRIMARY_REFERENCES, RESOURCE_CHECKS, RESOURCES_CHECKED_ON } from '@/lib/content/academy-resources-notes';
import { formatVerified } from '@/lib/utils';
import { site } from '@/lib/site.config';

const PATH = '/academy/resources/';

/** Opened on RESOURCES_CHECKED_ON; quoted in the quick answer's key fact. */
const NPMA_RELEASE =
  'https://npmapestworld.org/content-pages/press-releases/npma-pro-certified-applications-now-open-for-pest-management-professionals';

export const metadata: Metadata = pageMeta({
  title: 'Pest control training resources the crew recommends',
  description: `Podcasts, certifications, courses, apps and field tools that pest control pros in the ${site.discord.name} point each other to, each dated to when it was shared.`,
  path: PATH,
});

function Outbound({ href, children, className = 'link' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function ResourcesPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy/' },
    { name: 'Resources', href: PATH },
  ];
  const graph = buildGraph({ path: PATH, pageType: 'CollectionPage', crumbs });
  const checkedOn = formatVerified(RESOURCES_CHECKED_ON);
  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-8">
        <p className="eyebrow mb-3">Academy &middot; Resources</p>
        <h1 className="display mb-4 max-w-[18ch]">Where the crew goes to learn.</h1>

        <div className="mb-8 mt-6 max-w-[52rem]">
          <QuickAnswer
            question="What training resources do pest control pros recommend to each other?"
            answer={
              <>
                Working pros in the {site.discord.name} point each other to NPMA&rsquo;s PRO Certified
                credential, the BCE Podcast for anyone weighing board certification, Pest Posse video
                training, NC State&rsquo;s field scopes and ID kits, and lookup tools for EPA-registered
                pesticides and AI pest ID. A member&rsquo;s tip is a lead: check the source before you rely
                on it.
              </>
            }
            fact={
              <>
                NPMA PRO Certified asks for at least one year of experience at a pest management company and
                a two-hour exam, and the credential renews every 3 years (
                <Outbound href={NPMA_RELEASE}>NPMA, February 2025</Outbound>).
              </>
            }
            verifiedOn={RESOURCES_CHECKED_ON}
            stampLabel="Updated"
            reviewer={{ name: EDITOR.name, href: EDITOR.path }}
          />
        </div>

        <p className="lede mb-4">
          Podcasts, certifications, courses and tools members of the {site.discord.name} recommend to each
          other. Shared by the crew and dated. We don’t name members.
        </p>
        <p className="mb-10 max-w-[62ch] text-ink2">
          Each card keeps the member&rsquo;s own words and the date they shared the tip. Under it is what we
          found when we opened the resource ourselves on {checkedOn}, who it suits, and the page we checked.
          Where the two differ, the card says so.
        </p>

        <ul className="mb-12 grid gap-3 md:grid-cols-2">
          {RESOURCES.map((r) => {
            const check = RESOURCE_CHECKS[r.name];
            return (
              <li key={r.name} className="card flex h-full flex-col p-5">
                <p className="h3 mb-2">
                  {r.link ? (
                    <Outbound href={r.link} className="hover:text-blood">
                      {r.name}
                    </Outbound>
                  ) : (
                    r.name
                  )}
                </p>
                <p className="mb-2 text-[0.9375rem] leading-relaxed text-ink2">
                  <span className="font-semibold text-ink">The tip:</span> {r.what}
                </p>
                <p className="mb-4 text-xs text-ink3">
                  Shared by{' '}
                  {r.who === 'LTK Director'
                    ? `the ${site.shortName} Director`
                    : r.who.startsWith('#')
                      ? `the crew in ${r.who}`
                      : `an ${site.shortName} member`}{' '}
                  &middot; {r.when}
                </p>
                {check ? (
                  <div className="mt-auto border-t border-rule pt-4 text-sm leading-relaxed text-ink2">
                    <p className="mb-2">
                      <span className="font-semibold text-ink">What we found:</span> {check.found}
                    </p>
                    <p className="mb-2">
                      <span className="font-semibold text-ink">Good for:</span> {check.goodFor}
                    </p>
                    {check.checked?.length || check.onSite?.length ? (
                      <p className="text-xs text-ink3">
                        {check.checked?.length ? <>Checked: </> : <>On this site: </>}
                        {check.checked?.map((c, i) => (
                          <span key={c.url}>
                            {i > 0 ? ' · ' : null}
                            <Outbound href={c.url}>{c.label}</Outbound>
                          </span>
                        ))}
                        {check.checked?.length && check.onSite?.length ? <> &middot; On this site: </> : null}
                        {check.onSite?.map((o, i) => (
                          <span key={o.href}>
                            {i > 0 ? ' · ' : null}
                            <a href={o.href} className="link">
                              {o.label}
                            </a>
                          </span>
                        ))}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <section aria-labelledby="references" className="mb-12 max-w-[62ch]">
          <h2 id="references" className="h2 mb-3">
            Free references behind the pest ID library
          </h2>
          <p className="mb-4 text-ink2">
            Agency and land-grant extension pages, free to read, that the sourced guides in the{' '}
            <a href={PEST_ID_PATH} className="link">
              pest ID library
            </a>{' '}
            cite. Each was opened on {checkedOn}.
          </p>
          <ul className="space-y-3">
            {PRIMARY_REFERENCES.map((ref) => (
              <li key={ref.url}>
                <Outbound href={ref.url}>{ref.name}</Outbound>
                <span className="block text-[0.9375rem] leading-relaxed text-ink2">{ref.goodFor}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="label-panel mb-12 max-w-[52rem]">
          <div className="label-bar">
            <span>Commercial audit tip: {AUDIT_TIP.title}</span>
            <span>{AUDIT_TIP.when}</span>
          </div>
          <div className="py-4 pl-[1.35rem] pr-5 text-[0.9375rem] leading-relaxed text-ink">
            <p>{AUDIT_TIP.body}</p>
            <p className="mt-2 text-xs text-ink3">From a food-safety specialist in the Discord</p>
          </div>
        </div>

        <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[46ch] text-ink2">
            <span className="font-semibold text-ink">Know a resource that belongs here?</span> Drop it in
            #training-grounds.
          </p>
          <DiscordButton>Share it on Discord</DiscordButton>
        </div>
      </div>
    </>
  );
}
