const SUMMARY_MAX_LENGTH = 160;

/** Plain text for the meta description: no HTML, cut at a whole word. */
export function summarize(paragraphs: string[], maxLength = SUMMARY_MAX_LENGTH): string {
  const text = paragraphs
    .join(' ')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s.,:;—-]+$/, '')}…`;
}
