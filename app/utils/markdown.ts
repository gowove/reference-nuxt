// The About pages need only a heading, paragraphs and links, so a few lines
// render them, with no Markdown library.

const escape = (text: string): string =>
  text.replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c,
  );

const inline = (text: string): string =>
  escape(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');

export interface MarkdownPage {
  title: string;
  html: string;
}

export const renderMarkdown = (source: string): MarkdownPage => {
  let title = '';
  const blocks: string[] = [];
  for (const block of source.trim().split(/\n\s*\n/)) {
    const text = block.trim().replace(/\s*\n\s*/g, ' ');
    if (text.startsWith('# ')) {
      title = text.slice(2);
    } else {
      blocks.push(`<p>${inline(text)}</p>`);
    }
  }
  return { title, html: blocks.join('\n') };
};
