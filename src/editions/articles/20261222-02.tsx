import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { Reveal, readerSizeClass, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261222-02.css';

function renderWithFootnoteRef(
  text: string,
  activeNote: number | null,
  onJump: (noteNum: number) => void,
) {
  const match = text.match(/^([\s\S]*?)(\[(\d+)\])$/);
  if (!match) return text;
  const [, body, marker, numStr] = match;
  const noteNum = Number(numStr);
  return (
    <>
      {body}
      <a
        id={`w20261222-02-ref-${noteNum}`}
        href={`#w20261222-02-fn-${noteNum}`}
        className={`w20261222-02-fn-ref ${activeNote === noteNum ? 'is-active' : ''}`}
        aria-label={`跳转至补注 ${noteNum}`}
        onClick={() => onJump(noteNum)}
      >
        {marker}
      </a>
    </>
  );
}

function MissingIndexWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const [alleyErased, setAlleyErased] = useState(true);

  // Surviving page count silently shrinks from 142 -> 141 -> 140 as the reader reaches the end
  const survivingPages = spanProgress >= 0.78 ? 140 : spanProgress >= 0.42 ? 141 : 142;

  const footnotes = article.footnotes ?? [];

  return (
    <div ref={rootRef} className="w20261222-02">
      {/* ── 蒙得维的亚环形书库扉页 ── */}
      <header className="w20261222-02-hero">
        <div className="w20261222-02-hero-grid">
          <div>
            <div className="w20261222-02-kicker">
              <span>{article.genre}</span>
              <span>·</span>
              <span>仿 {article.inspiredAuthor}</span>
            </div>

            <h1 className="w20261222-02-title">{article.title}</h1>
            <p className="w20261222-02-subtitle">
              {article.subtitle} · {article.inspiredWork}
            </p>

            <div className="w20261222-02-codex-bar">
              <div>
                <div className="w20261222-02-stat-label">残本实存页数</div>
                <div className="w20261222-02-stat-val tabular-nums">{survivingPages} 页</div>
              </div>
              <div>
                <div className="w20261222-02-stat-label">所指涉最高页码</div>
                <div className="w20261222-02-stat-val tabular-nums">p. 4700+</div>
              </div>
              <div>
                <div className="w20261222-02-stat-label">补注条数</div>
                <div className="w20261222-02-stat-val tabular-nums">{footnotes.length} 条</div>
              </div>
            </div>
          </div>

          <figure className="w20261222-02-plate">
            <div className="w20261222-02-plate-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261222-02-plate-img"
              />
            </div>
            <figcaption className="w20261222-02-plate-cap">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── 正文抄本 × 右侧索引卡迷宫 ── */}
      <div className="w20261222-02-workspace">
        <article className="w20261222-02-folio" aria-label="抄本考正文与补注">
          <div className="w20261222-02-folio-head">
            <span>暗褐色亚麻布十六开本 · 考据稿</span>
            <span className="tabular-nums">当前清点：{survivingPages} / 142 页</span>
          </div>

          <div className={`w20261222-02-prose book-prose ${sizeClass}`}>
            {article.blocks.map((block, index) => (
              <Reveal key={`p-${index}`} as="p">
                {renderWithFootnoteRef(block.text, activeNote, setActiveNote)}
              </Reveal>
            ))}

            {/* ── 补注区（始终可见，点击正文 [n] 跳转并高亮，提供回跳） ── */}
            {footnotes.length > 0 && (
              <section className="w20261222-02-footnotes" aria-label="补注">
                <div className="w20261222-02-fn-heading">补注 · 文献附记</div>
                <div className="w20261222-02-fn-list">
                  {footnotes.map((fn, idx) => {
                    const noteNum = idx + 1;
                    return (
                      <div
                        key={`fn-${noteNum}`}
                        id={`w20261222-02-fn-${noteNum}`}
                        className={`w20261222-02-fn-item book-prose ${sizeClass} ${
                          activeNote === noteNum ? 'is-active' : ''
                        }`}
                      >
                        <p>{fn}</p>
                        <a
                          href={`#w20261222-02-ref-${noteNum}`}
                          className="w20261222-02-fn-back"
                          aria-label={`返回正文第 ${noteNum} 处注记`}
                          onClick={() => setActiveNote(noteNum)}
                        >
                          ↩ 返回正文 [{noteNum}]
                        </a>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Right Sticky Library Catalog Drawer */}
        <aside className="w20261222-02-cabinet" aria-label="失踪索引卡片盒">
          <div className="w20261222-02-drawer-box">
            <div className="w20261222-02-drawer-head">
              <span>索引卡片盒</span>
              <span className="tabular-nums">142 → {survivingPages}</span>
            </div>

            <div className="w20261222-02-cards">
              <div className="w20261222-02-index-card">
                <div className="w20261222-02-card-top">
                  <span>M 部</span>
                  <span className="tabular-nums">见页 3104</span>
                </div>
                <div className="w20261222-02-card-term">梅尔卡多街第三十七号的蓝铁门</div>
              </div>

              <div className="w20261222-02-index-card">
                <div className="w20261222-02-card-top">
                  <span>W 部</span>
                  <span className="tabular-nums">见页 3105—3108</span>
                </div>
                <div className="w20261222-02-card-term">未被写出的第三封复信</div>
              </div>

              {/* Interactive Lavalle Erasure Card */}
              <button
                type="button"
                className="w20261222-02-index-card w20261222-02-card-btn"
                aria-pressed={alleyErased}
                aria-label={
                  alleyErased
                    ? '复原索引卡中的圣佩德罗巷词条'
                    : '以校对员拉瓦列的铅笔划去圣佩德罗巷词条'
                }
                onClick={() => setAlleyErased((prev) => !prev)}
              >
                <div className="w20261222-02-card-top">
                  <span>S 部 · 末页</span>
                  <span>{alleyErased ? '仅余铅字压痕' : '原编地籍词条'}</span>
                </div>
                <div className={`w20261222-02-card-term ${alleyErased ? 'is-erased' : ''}`}>
                  圣佩德罗巷（喷泉左侧）
                </div>
                <div className="w20261222-02-card-action">
                  {alleyErased ? '点击复原一九六〇年旧图' : '点击以拉瓦列铅笔划去'}
                </div>
              </button>
            </div>

            {/* 1960 Municipal Map Synchronized Revision Diagram */}
            <div className="w20261222-02-map-box">
              <div className="w20261222-02-map-label">
                <span>一九六〇年市政图</span>
                <span>{alleyErased ? '灰砖高墙' : '石板小巷'}</span>
              </div>
              <svg
                className="w20261222-02-map-svg"
                viewBox="0 0 280 124"
                role="img"
                aria-label={
                  alleyErased
                    ? '市政图上圣佩德罗巷已消失，喷泉左侧只余一堵严丝合缝的灰砖高墙'
                    : '市政图上干涸喷泉左侧标出一条狭窄石板巷：圣佩德罗巷'
                }
              >
                {/* Blocks: Monastery & Tannery */}
                <rect x="14" y="16" width="84" height="40" fill="#2A241E" stroke="#7A6853" strokeWidth="1" />
                <text x="56" y="40" textAnchor="middle" fill="#CBBDA8" fontSize="10">
                  修道院旧址
                </text>

                <rect x="14" y="70" width="84" height="38" fill="#2A241E" stroke="#7A6853" strokeWidth="1" />
                <text x="56" y="93" textAnchor="middle" fill="#CBBDA8" fontSize="10">
                  制革厂
                </text>

                {/* Dry stone fountain */}
                <circle cx="136" cy="62" r="14" fill="#231F1B" stroke="#C99B52" strokeWidth="1.2" />
                <circle cx="136" cy="62" r="5" fill="none" stroke="#8F7754" strokeWidth="1" />
                <text x="136" y="92" textAnchor="middle" fill="#B5A68E" fontSize="9">
                  干涸喷泉
                </text>

                {/* Right side: either San Pedro Alley or solid grey brick wall */}
                {alleyErased ? (
                  <g>
                    <rect x="172" y="16" width="94" height="92" fill="#3B3A37" stroke="#8C8980" strokeWidth="1.2" />
                    <line x1="172" y1="38" x2="266" y2="38" stroke="#252422" strokeWidth="1" />
                    <line x1="172" y1="62" x2="266" y2="62" stroke="#252422" strokeWidth="1" />
                    <line x1="172" y1="86" x2="266" y2="86" stroke="#252422" strokeWidth="1" />
                    <text x="219" y="56" textAnchor="middle" fill="#DDD7CA" fontSize="10">
                      严丝合缝的灰砖高墙
                    </text>
                    <text x="219" y="76" textAnchor="middle" fill="#A19B8F" fontSize="8.5">
                      （无巷名 · 无涂改痕）
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect x="172" y="16" width="94" height="34" fill="#2A241E" stroke="#7A6853" strokeWidth="1" />
                    <rect x="172" y="74" width="94" height="34" fill="#2A241E" stroke="#7A6853" strokeWidth="1" />
                    <rect x="172" y="50" width="94" height="24" fill="#3F3426" stroke="#C99B52" strokeDasharray="3 2" />
                    <text x="219" y="65" textAnchor="middle" fill="#F4D8A1" fontSize="10">
                      圣佩德罗巷 →
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

MissingIndexWorld.editionMeta = {
  articleId: '20261222-02',
  editionBadge: '',
  editionTitle: '失踪索引卡片迷宫版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default MissingIndexWorld;
