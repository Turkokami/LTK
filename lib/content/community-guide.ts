/**
 * community-guide.ts — the shape for per-item guide copy on templated pages.
 *
 * Forum categories and sponsor pages share one template each. A paragraph added
 * to the template would render on every sibling, which is scaled boilerplate. So long-form copy
 * lives on the individual entry instead (lib/content/community-forums.ts,
 * lib/content/partner-pages.ts) and the template renders it only when the entry has one.
 *
 * Every entry is written for that one item. If two entries start to read alike, cut one.
 *
 * Inline links inside `body` and `list` strings use [text](href):
 *   - a site path, e.g. [state licensing](/academy/licensing/)
 *   - `discord` for the invite in site.config.ts, e.g. [the Discord](discord)
 *   - an https URL for an outbound link (rendered rel="sponsored noopener" on sponsor pages)
 * Link only to routes that exist under app/. Rendered by components/community/CommunityGuide.tsx.
 */

export interface GuideSection {
  /** Sentence case. Rendered as an h2. */
  heading: string;
  /** Paragraphs, in order. */
  body?: string[];
  /** A bulleted list after the paragraphs. */
  list?: string[];
  /** A numbered list after the paragraphs, for steps that happen in order. */
  steps?: string[];
}

/** Long-form copy for one forum category page. */
export interface ForumGuide {
  /** Overrides the template's generated <title> candidates (fitTitle picks the first that fits). */
  metaTitles?: string[];
  /** Overrides the generated meta description. Must land in 140–160 characters. */
  metaDescription?: string;
  /** Opening paragraph, shown under the H1. Plain text, no links. */
  intro: string;
  sections: GuideSection[];
}

/** Long-form copy for one sponsor thank-you page. */
export interface SponsorStory {
  /** Eyebrow above the story: the sponsor relationship, labelled plainly. */
  label: string;
  /** Overrides the generated meta description. Must land in 140–160 characters. */
  metaDescription?: string;
  sections: GuideSection[];
}
