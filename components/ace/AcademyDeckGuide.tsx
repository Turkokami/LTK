import type { DeckGuide } from '@/lib/content/academy-deck-guides';

/**
 * AcademyDeckGuide: the long-form study notes for one slide deck. Server component.
 * Rendered by app/academy/ace/decks/[deck]/page.tsx only for a deck whose entry carries a
 * `guide`, so no deck gets text written for another. The QuickAnswer is rendered by the page,
 * above the viewer, so the answer comes first.
 */
export function AcademyDeckGuide({ guide }: { guide: DeckGuide }) {
  return (
    <section aria-labelledby="deck-guide" className="mt-12">
      <div className="prose-bulletin">
        {guide.sections.map((s, i) => (
          <section key={s.heading}>
            <h2 id={i === 0 ? 'deck-guide' : undefined} className="h2 mb-3 mt-10">
              {s.heading}
            </h2>
            {s.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {s.items?.length ? (
              <dl className="mt-4 space-y-4">
                {s.items.map((it) => (
                  <div key={it.term}>
                    <dt className="font-semibold text-ink">{it.term}</dt>
                    <dd className="mt-1">{it.body}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        ))}
      </div>

      {guide.related.length ? (
        <div className="card mt-10 p-5">
          <p className="eyebrow mb-2">Keep going</p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {guide.related.map((r) => (
              <li key={r.href}>
                <a href={r.href} className="link">
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <h2 className="h2 mb-3 mt-10">Sources</h2>
      <ul className="space-y-1.5 text-sm">
        {guide.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} className="link" target="_blank" rel="noopener noreferrer">
              {s.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
