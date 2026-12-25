import { useState } from 'react';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';

const BUTTON_SPECIMENS = [
  {
    id: 'horn',
    name: '四眼牛角扣',
    color: '#3A322C',
    note: '黑呢大衣上掉下来的，厚实沉稳，却想不起大衣去了哪里。',
  },
  {
    id: 'shell',
    name: '小贝壳扣',
    color: '#DDD5C5',
    note: '衬衫领口备用的那一颗，泛着一点旧珠光。',
  },
  {
    id: 'cloth',
    name: '包布扣',
    color: '#8D7E71',
    note: '早年羊毛衫上的，布面早已磨得起了细毛。',
  },
  {
    id: 'glass',
    name: '浅青玻璃扣（一对）',
    color: '#89A8A1',
    note: '邻院周大妈从针线笸箩里翻出来递给我的。人已不在，扣子捏在指尖还凉丝丝的。',
  },
] as const;

function TinBoxEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [receiptFlipped, setReceiptFlipped] = useState(false);
  const [activeButtonId, setActiveButtonId] = useState<string>('glass');
  const [postcardOpen, setPostcardOpen] = useState(true);

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const blocks = article.blocks;
  const activeSpecimen =
    BUTTON_SPECIMENS.find((item) => item.id === activeButtonId) ?? BUTTON_SPECIMENS[3];

  return (
    <div className="ed-tin">
      {/* Margin-band opening spread inspired by literary magazine art direction */}
      <div className="ed-tin-opening">
        <aside className="ed-tin-band" aria-hidden="true">
          <span className="ed-tin-band-text">ARCHIVE TIN · 1998 — 2026 · 清点旧物</span>
        </aside>

        <div className="ed-tin-hero">
          <div className="ed-tin-kicker">
            <span>{article.genre}</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
          </div>
          <h1 className="ed-tin-title">{article.title}</h1>
          <p className="ed-tin-subtitle">{article.subtitle}</p>

          <figure className="ed-tin-plate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="plate-img"
            />
            <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
          </figure>
        </div>
      </div>

      {/* Prose woven with tactile archival artifacts from inside the tin box */}
      <article className={`ed-tin-body book-prose ${sizeClass}`}>
        {blocks.slice(0, 3).map((b, i) => (
          <p key={`p-${i}`}>{b.text}</p>
        ))}

        {/* Artifact 1: 1998 Gas Deposit Receipt */}
        <aside className="ed-artifact-wrap" aria-label="盒中旧物：一九九八年煤气押金单">
          <button
            type="button"
            className={`ed-receipt ${receiptFlipped ? 'flipped' : ''}`}
            onClick={() => setReceiptFlipped((v) => !v)}
          >
            <div className="ed-receipt-top">
              <span className="ed-receipt-stamp">凭 条</span>
              <span className="ed-receipt-no tabular-nums">NO. 1998-12-094</span>
            </div>
            {!receiptFlipped ? (
              <>
                <div className="ed-receipt-title">煤气钢瓶押金收据</div>
                <div className="ed-receipt-rows">
                  <div>日期：一九九八年冬</div>
                  <div>经手人：<span className="ed-faded-ink">陈（蓝圆珠笔迹已淡）</span></div>
                  <div>状态：叠得方方正正 · 留存二十八年</div>
                </div>
                <div className="ed-artifact-hint">轻触翻看背面批注 ↻</div>
              </>
            ) : (
              <>
                <div className="ed-receipt-title">背面批注 · 早作废</div>
                <p className="ed-receipt-backnote">
                  “那家煤气站早已拆成了一片小花园，单子却还工工整整留着……其实不过是胆小，怕哪一日忽然用得着，又怕丢了凭证便说不清来处。”
                </p>
                <div className="ed-artifact-hint">轻触翻回正面 ↻</div>
              </>
            )}
          </button>
        </aside>

        {blocks.slice(3, 5).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}

        {/* Artifact 2: Scattered Buttons Specimen Card */}
        <aside className="ed-buttons-card" aria-label="盒底散落的纽扣">
          <div className="ed-buttons-header">
            <span className="ed-mini-label">盒底清点 · 散落纽扣</span>
            <span className="ed-mini-sub">轻触纽扣检视来历</span>
          </div>
          <div className="ed-buttons-row">
            {BUTTON_SPECIMENS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`ed-button-disc ${activeButtonId === btn.id ? 'active' : ''}`}
                onClick={() => setActiveButtonId(btn.id)}
                aria-pressed={activeButtonId === btn.id}
              >
                <span className="ed-button-svg-wrap" aria-hidden="true">
                  <svg viewBox="0 0 40 40" width="38" height="38">
                    <circle cx="20" cy="20" r="17" fill={btn.color} fillOpacity="0.88" />
                    <circle
                      cx="20"
                      cy="20"
                      r="13"
                      fill="none"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="1"
                    />
                    <circle cx="16.5" cy="16.5" r="1.6" fill="var(--bg-page)" />
                    <circle cx="23.5" cy="16.5" r="1.6" fill="var(--bg-page)" />
                    <circle cx="16.5" cy="23.5" r="1.6" fill="var(--bg-page)" />
                    <circle cx="23.5" cy="23.5" r="1.6" fill="var(--bg-page)" />
                  </svg>
                </span>
                <span className="ed-button-name">{btn.name}</span>
              </button>
            ))}
          </div>
          <p className="ed-button-caption">{activeSpecimen.note}</p>
        </aside>

        {blocks.slice(5, 7).map((b, i) => (
          <p key={`p3-${i}`}>{b.text}</p>
        ))}

        {/* Artifact 3: Folded Postcard with torn-off stamp */}
        <aside className="ed-postcard-wrap" aria-label="对折的旧明信片">
          <div className={`ed-postcard ${postcardOpen ? 'open' : 'folded'}`}>
            <div className="ed-postcard-head">
              <span className="ed-mini-label">铁盒角落 · 对折明信片</span>
              <button
                type="button"
                className="accent-action"
                style={{ fontSize: '0.74rem' }}
                onClick={() => setPostcardOpen((v) => !v)}
              >
                {postcardOpen ? '合上盖子' : '展开明信片'}
              </button>
            </div>
            {postcardOpen ? (
              <div className="ed-postcard-grid">
                <div className="ed-postcard-left">
                  <div className="ed-postcard-line">“得空来新单位坐坐。”</div>
                  <div className="ed-postcard-line">“出站口右拐，过红砖墙即见。”</div>
                  <div className="ed-postcard-line ed-postcard-muted">—— 附：手绘歪扭路线图一纸</div>
                </div>
                <div className="ed-postcard-right">
                  <div className="ed-stamp-void">
                    <span>邮票</span>
                    <span>已撕去</span>
                  </div>
                  <div className="ed-postcard-meta">拖延三年 · 早已退休回南方</div>
                </div>
              </div>
            ) : (
              <p className="ed-postcard-closed-note">
                “惭愧常使人健忘，有时也使人把欠下的情分悄悄藏进盒底，盖上盖子，假装眼不见为净。”
              </p>
            )}
          </div>
        </aside>

        {blocks.slice(7).map((b, i) => (
          <p key={`p4-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

TinBoxEdition.editionMeta = {
  articleId: '20261225-01',
  editionBadge: '实验版 · 旧物手账',
  editionTitle: '旧物开盒手账排版',
};

export default TinBoxEdition;
