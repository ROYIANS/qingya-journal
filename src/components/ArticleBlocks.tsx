import type { ContentBlock, FontSizeMode } from '../types/journal';

interface ArticleBlocksProps {
  blocks: ContentBlock[];
  footnotes?: string[];
  fontSize: FontSizeMode;
}

export function ArticleBlocks({ blocks, footnotes, fontSize }: ArticleBlocksProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <article className={`book-prose ${sizeClass}`}>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        switch (block.type) {
          case 'interlude':
            return (
              <p key={key} className="interlude">
                {block.text}
              </p>
            );
          case 'section':
            return (
              <h2 key={key} className="section-head">
                {block.text}
              </h2>
            );
          case 'stage':
            return (
              <p key={key} className="stage-dir">
                {block.text}
              </p>
            );
          case 'inv':
            return (
              <p key={key} className="inv-item">
                {block.text}
              </p>
            );
          case 'poem':
            return (
              <p key={key} className="poem-line">
                {block.text}
              </p>
            );
          case 'poem_gap':
            return (
              <p key={key} className="poem-gap">
                {block.text}
              </p>
            );
          default:
            return <p key={key}>{block.text}</p>;
        }
      })}

      {footnotes && footnotes.length > 0 && (
        <aside className="footnotes" aria-label="注释">
          {footnotes.map((note, idx) => (
            <p key={idx}>{note}</p>
          ))}
        </aside>
      )}
    </article>
  );
}
