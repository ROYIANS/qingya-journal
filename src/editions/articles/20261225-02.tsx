import { useState } from 'react';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';

function AntiAiCritiqueEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [stampRevealed, setStampRevealed] = useState(false);

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const blocks = article.blocks;

  return (
    <div className="ed-critique">
      {/* Magazine Newspaper Masthead with Ironic Interactive Rubber Stamp */}
      <header className="ed-critique-head">
        <div className="ed-critique-rubric">
          <span>CULTURAL CRITIQUE · DEC 25, 2026</span>
          <span>33⅓ RPM · SIDE A · SAXOPHONE</span>
        </div>

        <div className="ed-critique-title-row">
          <div className="ed-critique-title-col">
            <h1 className="ed-critique-title">{article.title}</h1>
            <p className="ed-critique-sub">
              {article.subtitle} · 仿 {article.inspiredAuthor}
            </p>
          </div>

          <button
            type="button"
            className={`ed-ironic-stamp ${stampRevealed ? 'revealed' : ''}`}
            onClick={() => setStampRevealed((v) => !v)}
            title="点击翻转认证印章"
          >
            <span className="ed-stamp-ring">
              {!stampRevealed ? (
                <>
                  <span className="ed-stamp-top">100% HUMAN</span>
                  <span className="ed-stamp-mid">绝无AI参与</span>
                  <span className="ed-stamp-bot">点击验真</span>
                </>
              ) : (
                <>
                  <span className="ed-stamp-top">IRONY MODE</span>
                  <span className="ed-stamp-mid">全文AI撰写</span>
                  <span className="ed-stamp-bot">点击翻回</span>
                </>
              )}
            </span>
          </button>
        </div>
      </header>

      {/* Part 1: Two-Column Literary Magazine Flow (collapses to 1 col on mobile) */}
      <article className={`ed-critique-cols book-prose ${sizeClass}`}>
        {blocks.slice(0, 5).map((b, i) => (
          <p key={`c1-${i}`} className={i === 0 ? 'ed-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      {/* Mid-spread Dramatic Pull Quote + Vinyl Margin Callout */}
      <blockquote className="ed-critique-pull">
        <div className="ed-critique-pull-mark" aria-hidden="true">
          “
        </div>
        <p>
          这就像一个在唱片店打工的机器人，一边认真擦拭着黑胶唱片上的灰尘，一边由衷赞叹：“人类手指留下的划痕，听起来真不错呀。”
        </p>
        <footer>—— 也许我们真正排斥的从来不是技术本身，而是“假装有心”。</footer>
      </blockquote>

      {/* Part 2: Asymmetric Spread — Plate Anchored Beside Prose */}
      <div className="ed-critique-split">
        <div className={`book-prose ${sizeClass}`}>
          {blocks.slice(5, 8).map((b, i) => (
            <p key={`c2-${i}`}>{b.text}</p>
          ))}
        </div>

        <figure className="ed-critique-plate">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            className="plate-img"
          />
          <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
          <div className="ed-vinyl-note">
            <span className="ed-vinyl-disc" aria-hidden="true" />
            <span>
              唱盘里的萨克斯风吹完最后一个长音，唱针落进内圈，发出轻微而规律的“沙、沙”声。
            </span>
          </div>
        </figure>
      </div>

      {/* Coda */}
      <article className={`ed-critique-coda book-prose ${sizeClass}`}>
        {blocks.slice(8).map((b, i) => (
          <p key={`c3-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

AntiAiCritiqueEdition.editionMeta = {
  articleId: '20261225-02',
  editionBadge: '实验版 · 反讽画报双栏',
  editionTitle: '双栏画报与反讽印章版',
};

export default AntiAiCritiqueEdition;
