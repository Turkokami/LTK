import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta, fitTitle, pickDescription } from "@/lib/seo/metadata";
import { buildGraph } from "@/lib/schema/graph";
import { eventEntities } from "@/lib/schema/entities";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { DiscordButton } from "@/components/community/Discord";
import { SponsorStrip } from "@/components/community/Sponsors";
import { PestWorldMerch } from "@/components/community/PestWorldMerch";
import { EVENTS, statusLabel } from "@/lib/content/events-feed";
import { getSponsor } from "@/lib/content/sponsors";
import { site } from "@/lib/site.config";

/** /arena/tournaments/<id>/: one LTK event: poster, sponsors, updates (newest first), stream. */

export const dynamicParams = false;

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const e = EVENTS.find((x) => x.id === slug);
  if (!e) return {};
  const sponsors = e.sponsors
    .map((id) => getSponsor(id)?.name)
    .filter(Boolean)
    .join(", ");
  // Only promise results in the title when the page actually shows updates.
  const hasResults = (e.updates?.length ?? 0) > 0;
  return pageMeta({
    title: fitTitle(
      // Only name sponsors in the title when the event has some.
      e.sponsors.length
        ? hasResults
          ? [`${e.name}: results, poster and sponsors`, `${e.name}: results and sponsors`, e.name]
          : [`${e.name}: poster and sponsors`, `${e.name}: sponsors`, e.name]
        : hasResults
          ? [`${e.name}: results and poster`, `${e.name}: results`, e.name]
          : [`${e.name}: poster and details`, e.name],
    ),
    description:
      e.seoDescription ??
      pickDescription(`${e.name} (${e.when.split(" · ")[0]}): ${e.summary}`, [
        ` Sponsored by ${sponsors}.`,
        hasResults ? " Posters, sponsors and results." : " Poster and sponsors.",
        hasResults ? " Sponsors and results." : " Sponsors.",
        " An LTK Discord event.",
      ]),
    path: `/arena/tournaments/${e.id}/`,
    ogImage: e.image?.src.endsWith(".webp")
      ? `${e.image.src.replace(/\.webp$/, "-og.jpg")}`
      : undefined,
  });
}

export default async function TournamentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const e = EVENTS.find((x) => x.id === slug);
  if (!e) notFound();
  const path = `/arena/tournaments/${e.id}/`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Arena", href: "/arena/" },
    { name: "Tournaments", href: "/arena/tournaments/" },
    { name: e.name, href: path },
  ];
  const graph = buildGraph({
    path,
    crumbs,
    // No Event markup for events LTK didn't organise (PestWorld is NPMA's), and in-person events
    // get their venue rather than a VirtualLocation, so the markup matches what the page says.
    primary:
      e.startDate && !e.externalHost
        ? eventEntities({
            path,
            events: [
              {
                slug: e.id,
                name: e.name,
                description: e.summary,
                startDate: e.startDate,
                endDate: e.endDate,
                online: !e.venue,
                locationName: e.venue?.name,
                locationLocality: e.venue?.locality,
                locationRegion: e.venue?.region,
              },
            ],
          })
        : undefined,
  });

  return (
    <>
      <JsonLd graph={graph} />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className="shell pb-16">
        <p className="eyebrow mb-3">
          Arena &middot; {statusLabel(e)} &middot; {e.game}
        </p>
        <h1 className="display mb-3 max-w-[20ch]">{e.name}</h1>
        <p className="mono mb-4 text-ink3">{e.when}</p>
        <p className="lede mb-8 max-w-[60ch]">{e.summary}</p>

        <div
          className={
            e.image ? "grid items-start gap-8 lg:grid-cols-[2fr_3fr]" : ""
          }
        >
          {e.image ? (
            <img
              src={e.image.src}
              alt={e.image.alt}
              width={e.image.width}
              height={e.image.height}
              className="w-full rounded-md ring-1 ring-ruleStrong"
            />
          ) : null}
          <div>
            {e.updates?.length ? (
              <section aria-labelledby="updates">
                <h2 id="updates" className="h2 mb-4">
                  Updates
                </h2>
                {e.updates.map((u, i) => (
                  <article
                    key={u.title}
                    className={i ? "mt-8 border-t border-rule pt-8" : ""}
                  >
                    <p className="eyebrow mb-2">
                      {i === 0 ? "Latest" : "Earlier"}
                    </p>
                    <h3 className="h3 mb-3">{u.title}</h3>
                    {u.image ? (
                      <img
                        src={u.image.src}
                        alt={u.image.alt}
                        width={u.image.width}
                        height={u.image.height}
                        className="mb-4 w-full rounded-md"
                      />
                    ) : null}
                    {u.body.map((b) => (
                      <p key={b} className="mb-2 text-ink2">
                        {b}
                      </p>
                    ))}
                  </article>
                ))}
              </section>
            ) : null}
            {e.watch ? (
              <a
                href={e.watch}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-2"
              >
                Watch the stream
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {e.sponsors.length ? (
              <>
                <SponsorStrip
                  ids={e.sponsors}
                  label="Sponsored by"
                  className="mt-8"
                />
                <p className="mt-3 text-sm text-ink3">
                  Thank you to the sponsors who made it happen.{" "}
                  <a href="/partners/" className="link">
                    Sponsor the next one
                  </a>
                  .
                </p>
              </>
            ) : null}
          </div>
        </div>

        {e.id === "pestworld-2026" ? (
          <PestWorldMerch className="mt-12" />
        ) : null}

        {/* Per-event write-up. Only events with their own `about` text get this block; there is
            deliberately no shared fallback copy, so no two tournament pages carry the same prose. */}
        {e.about?.length ? (
          <div className="mt-12 max-w-[68ch]">
            {e.about.map((s) => (
              <section key={s.heading} className="mb-8">
                <h2 className="h2 mb-3">{s.heading}</h2>
                {s.body.map((b) => (
                  <p key={b} className="mb-3 text-ink2">
                    {b}
                  </p>
                ))}
              </section>
            ))}
            {e.sources?.length ? (
              <p className="text-sm text-ink3">
                Sources:{" "}
                {e.sources.map((src, i) => (
                  <span key={src.href}>
                    {i ? (i === e.sources!.length - 1 ? " and " : ", ") : null}
                    <a
                      href={src.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {src.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
        ) : null}

        {e.related?.length ? (
          <nav aria-labelledby="related" className="mt-10">
            <h2 id="related" className="h3 mb-3">
              Related
            </h2>
            <ul className="space-y-1 text-sm">
              {e.related.map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="link">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="card mt-12 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-[46ch] text-sm text-ink2">
            <span className="font-semibold text-ink">
              Brackets, sign-ups and full results
            </span>{" "}
            live in the {site.discord.name}.
          </p>
          <DiscordButton>Join the Discord</DiscordButton>
        </div>
        <p className="mt-6 text-sm">
          <a href="/arena/tournaments/" className="link">
            All tournaments
          </a>
        </p>
      </div>
    </>
  );
}
