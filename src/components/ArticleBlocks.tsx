import { Fragment } from 'react';
import type { ContentBlock, FontSizeMode, MagazineLayoutMode } from '../types/journal';

interface ArticleBlocksProps {
  blocks: ContentBlock[];
  footnotes?: string[];
  fontSize: FontSizeMode;
  layout?: MagazineLayoutMode;
  enableDropCap?: boolean;
}

const PURE_DIVIDER_RE = /^[-—*·•\s]+$/;
const PLAY_DIALOGUE_RE = /^([^\s：:]{1,6}：)(.*)$/s;

export function ArticleBlocks({
  blocks,
  footnotes,
  fontSize,
  layout = 'single',
  enableDropCap = false,
}: ArticleBlocksProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  const isPlay = blocks.some((b) => b.type === 'stage');
  const isHaibun =
    layout === 'poetry' &&
    blocks.some((b) => b.type === 'p') &&
    blocks.some((b) => b.type === 'poem');
  const firstProseIndex = enableDropCap
    ? blocks.findIndex((b) => b.type === 'p')
    : -1;

  const isMultiColumn =
    layout === 'two-col' || layout === 'three-col' || layout === 'feature-split';

  const bodyClass = [
    'book-prose',
    sizeClass,
    `mag-prose-${layout}`,
    isMultiColumn ? 'mag-columns' : '',
    isPlay ? 'mag-playscript' : '',
    isHaibun ? 'mag-haibun' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={bodyClass}>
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

          case 'poem': {
            if (block.text.includes('\n\n')) {
              const stanzas = block.text
                .split(/\n{2,}/)
                .map((s) => s.trim())
                .filter(Boolean);
              return (
                <Fragment key={key}>
                  {stanzas.map((stanza, sIdx) => (
                    <p key={`${key}-s${sIdx}`} className="poem-line poem-stanza">
                      {stanza}
                    </p>
                  ))}
                </Fragment>
              );
            }
            return (
              <p key={key} className="poem-line">
                {block.text}
              </p>
            );
          }

          case 'poem_gap': {
            if (PURE_DIVIDER_RE.test(block.text.trim())) {
              return <div key={key} className="poem-divider" role="separator" aria-hidden="true" />;
            }
            return (
              <p key={key} className="poem-line poem-gap">
                {block.text}
              </p>
            );
          }

          default: {
            if (isPlay) {
              const match = PLAY_DIALOGUE_RE.exec(block.text);
              if (match) {
                return (
                  <p key={key} className="play-line">
                    <strong className="play-speaker">{match[1]}</strong>
                    {match[2]}
                  </p>
                );
              }
            }

            if (index === firstProseIndex) {
              const trimmed = block.text.trimStart();
              const leadChar = trimmed[0];
              const rest = trimmed.slice(1);
              if (leadChar && /[\u4e00-\u9fff]/.test(leadChar)) {
                return (
                  <p key={key} className="mag-lead-p">
                    <span className="mag-dropcap">{leadChar}</span>
                    {rest}
                  </p>
                );
              }
            }

            return <p key={key}>{block.text}</p>;
          }
        }
      })}

      {footnotes && footnotes.length > 0 && (
        <aside className="footnotes" aria-label="注释">
          <div className="footnotes-title">注 释</div>
          {footnotes.map((note, idx) => (
            <p key={idx}>{note}</p>
          ))}
        </aside>
      )}
    </article>
  );
}
