import type { LicensingGuide } from '@/lib/content/academy-licensing-guides';
import { formatVerified } from '@/lib/utils';

/**
 * AcademyLicensingGuide: the "what you actually do, in order" notes for one state licensing page.
 * Server component. Rendered by app/academy/licensing/[state]/page.tsx only for a state whose
 * slug has an entry in LICENSING_GUIDES, so no state shows text written for another.
 */
export function AcademyLicensingGuide({ guide, stateName }: { guide: LicensingGuide; stateName: string }) {
  return (
    <section aria-labelledby="licensing-guide" className="mt-12">
      {guide.blocks.map((b, i) => {
        const id = i === 0 ? 'licensing-guide' : undefined;
        if (b.kind === 'steps') {
          return (
            <section key={b.heading}>
              <h2 id={id} className="h2 mb-3 mt-12">
                {b.heading}
              </h2>
              {b.intro ? <p className="prose-bulletin mb-5">{b.intro}</p> : null}
              <ol className="space-y-3">
                {b.steps.map((s, n) => (
                  <li key={s.title} className="card flex gap-4 p-5">
                    <span aria-hidden="true" className="mono shrink-0 text-blood">
                      {String(n + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{s.title}</p>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink2">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          );
        }
        if (b.kind === 'terms') {
          return (
            <section key={b.heading} className="prose-bulletin">
              <h2 id={id} className="h2 mb-3 mt-12">
                {b.heading}
              </h2>
              {b.intro ? <p>{b.intro}</p> : null}
              <dl className="mt-4 space-y-4">
                {b.terms.map((t) => (
                  <div key={t.term}>
                    <dt className="font-semibold text-ink">{t.term}</dt>
                    <dd className="mt-1">{t.body}</dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        }
        return (
          <section key={b.heading} className="prose-bulletin">
            <h2 id={id} className="h2 mb-3 mt-12">
              {b.heading}
            </h2>
            {b.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </section>
        );
      })}

      {guide.related.length ? (
        <div className="card mt-10 p-5">
          <p className="eyebrow mb-2">Keep going in {stateName}</p>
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

      <h2 className="h2 mb-3 mt-10">Agency sources for this guide</h2>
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
      <p className="mt-3 text-xs text-ink3">
        Verified against these pages on {formatVerified(guide.verifiedOn)}.
        {guide.verifiedNote ? ` ${guide.verifiedNote}` : null}
      </p>
    </section>
  );
}
