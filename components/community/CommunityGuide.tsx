import type { ReactNode } from 'react';
import { site } from '@/lib/site.config';
import { cx } from '@/lib/utils';
import type { GuideSection } from '@/lib/content/community-guide';

/**
 * Renders per-item guide copy (lib/content/community-guide.ts) as plain server-rendered HTML.
 * No client JS. Inline links are written [text](href) in the data:
 *   - a site path renders an internal link,
 *   - `discord` renders the invite from site.config.ts in a new tab,
 *   - an https URL renders an outbound link; `sponsored` marks it rel="sponsored noopener".
 */

const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

function GuideLink({ href, sponsored, children }: { href: string; sponsored?: boolean; children: ReactNode }) {
  if (href === 'discord') {
    return (
      <a href={site.discord.invite} target="_blank" rel="noopener noreferrer" className="link">
        {children}
        <span className="sr-only"> (opens Discord in a new tab)</span>
      </a>
    );
  }
  if (/^https:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel={sponsored ? 'sponsored noopener' : 'noopener noreferrer'} className="link">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <a href={href} className="link">
      {children}
    </a>
  );
}

/** Turns one data string into text and links. */
export function guideText(text: string, sponsored?: boolean): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(
      <GuideLink key={at} href={m[2] ?? '/'} sponsored={sponsored}>
        {m[1]}
      </GuideLink>,
    );
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function CommunityGuide({
  sections,
  idPrefix,
  sponsored,
  className,
}: {
  sections: GuideSection[];
  /** Keeps heading ids unique on the page. */
  idPrefix: string;
  /** Outbound https links in this copy are sponsor links. */
  sponsored?: boolean;
  className?: string;
}) {
  return (
    <div className={cx('prose-bulletin', className)}>
      {sections.map((s, i) => (
        <section key={s.heading} aria-labelledby={`${idPrefix}-${i}`}>
          <h2 id={`${idPrefix}-${i}`} className="h2 mb-3 mt-10">
            {s.heading}
          </h2>
          {s.body?.map((p, j) => <p key={j}>{guideText(p, sponsored)}</p>)}
          {s.list?.length ? (
            <ul className="mb-4 list-disc space-y-2 pl-5">
              {s.list.map((item, j) => (
                <li key={j}>{guideText(item, sponsored)}</li>
              ))}
            </ul>
          ) : null}
          {s.steps?.length ? (
            <ol className="mb-4 list-decimal space-y-2 pl-5">
              {s.steps.map((item, j) => (
                <li key={j}>{guideText(item, sponsored)}</li>
              ))}
            </ol>
          ) : null}
        </section>
      ))}
    </div>
  );
}
