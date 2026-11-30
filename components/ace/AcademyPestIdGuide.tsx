import type { PestIdGuide } from '@/lib/content/academy-pest-id-guides';

/**
 * AcademyPestIdGuide: sourced field ID notes for one Pest ID library group. Server component.
 * Rendered by app/academy/pest-id/[group]/page.tsx only for a group whose entry carries a
 * `guide`; the QuickAnswer for the same guide is rendered by the page, under the H1.
 */
export function AcademyPestIdGuide({ guide }: { guide: PestIdGuide }) {
  return (
    <section aria-labelledby="field-id" className="mb-12">
      <div className="prose-bulletin">
        {guide.sections.map((s, i) => (
          <section key={s.heading}>
            <h2 id={i === 0 ? 'field-id' : undefined} className="h2 mb-3 mt-10">
              {s.heading}
            </h2>
            {s.intro ? <p>{s.intro}</p> : null}
            {s.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {s.items?.length ? (
              <dl className="mt-4 space-y-4">
                {s.items.map((it) => (
                  <div key={it.name}>
                    <dt className="font-semibold text-ink">{it.name}</dt>
                    <dd className="mt-1">{it.body}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        ))}
      </div>

      {guide.related.length ? (
        <p className="mt-8 max-w-[62ch] text-sm text-ink2">
          <span className="font-semibold text-ink">Study it further:</span>{' '}
          {guide.related.map((r, i) => (
            <span key={r.href}>
              {i > 0 ? ' · ' : null}
              <a href={r.href} className="link">
                {r.label}
              </a>
            </span>
          ))}
        </p>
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
      <p className="mt-3 text-xs text-ink3">Sources opened and checked on the date in the quick answer above.</p>
    </section>
  );
}
