import { useState } from 'react';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';

const TITLE_SCATTER = [
  { char: '灰', shift: 0 },
  { char: '盐', shift: 14 },
  { char: '镇', shift: 4 },
  { char: '的', shift: 22 },
  { char: '十', shift: 8 },
  { char: '二', shift: 26 },
  { char: '月', shift: 10 },
  { char: '没', shift: 28 },
  { char: '有', shift: 14 },
  { char: '雪', shift: 2 },
];

function GraySaltTownEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [echoMode, setEchoMode] = useState<'vivid' | 'faint'>('vivid');

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className={`ed-rulfo ${echoMode === 'faint' ? 'ed-rulfo-faint' : ''}`}>
      {/* Wind-scattered experimental title + vertical ghostly whisper (directly honoring Mengya spread 5) */}
      <header className="ed-rulfo-head">
        <div className="ed-rulfo-title-stage">
          <div className="ed-rulfo-kicker">
            <span>POLYPHONIC GHOST FICTION · 仿 {article.inspiredAuthor}</span>
            <button
              type="button"
              className="ed-wind-toggle"
              onClick={() => setEchoMode((m) => (m === 'vivid' ? 'faint' : 'vivid'))}
            >
              {echoMode === 'vivid' ? '风声收淡' : '唤起回声'}
            </button>
          </div>

          <h1 className="ed-rulfo-title" aria-label={article.title}>
            {TITLE_SCATTER.map((item, idx) => (
              <span
                key={idx}
                className="ed-scatter-char"
                style={{ transform: `translateY(${item.shift}px)` }}
                aria-hidden="true"
              >
                {item.char}
              </span>
            ))}
          </h1>

          <p className="ed-rulfo-sub">{article.subtitle}</p>
        </div>

        <aside className="ed-rulfo-vert-echo" aria-hidden="true">
          身子没回来，念头早回来了。
        </aside>
      </header>

      {/* Polyphonic Two-Voice Flow: Living narrator on main spine, Ghost voices drifting right */}
      <article className={`ed-rulfo-stream book-prose ${sizeClass}`}>
        {article.blocks.map((block, idx) => {
          const isGhostWhisper = block.type === 'interlude';
          const isVoiceFromWall = idx === 16 || idx === 19;

          if (idx === 14) {
            return (
              <div key={`wrap-${idx}`}>
                <figure className="ed-rulfo-plate">
                  <img
                    src={resolveAssetPath(article.image)}
                    alt={article.imageCaption || article.title}
                    className="plate-img"
                  />
                  <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
                </figure>
                <p className="ed-voice-living">{block.text}</p>
              </div>
            );
          }

          if (isGhostWhisper) {
            return (
              <aside key={`ghost-${idx}`} className="ed-voice-ghost" aria-label="风中的复调回声">
                <span className="ed-ghost-tag">〔风声 · 墙缝回声〕</span>
                <p>{block.text}</p>
              </aside>
            );
          }

          if (isVoiceFromWall) {
            return (
              <p key={`wall-${idx}`} className="ed-voice-offset">
                {block.text}
              </p>
            );
          }

          return (
            <p key={`liv-${idx}`} className="ed-voice-living">
              {block.text}
            </p>
          );
        })}
      </article>
    </div>
  );
}

GraySaltTownEdition.editionMeta = {
  articleId: '20261225-04',
  editionBadge: '实验版 · 复调风蚀散排',
  editionTitle: '风蚀散排与复调双声部版',
};

export default GraySaltTownEdition;
