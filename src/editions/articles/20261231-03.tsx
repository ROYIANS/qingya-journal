import { useCallback, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261231-03.css';

const DEBET_ITEMS = [
  '撕去的365张薄日历',
  '受潮的粗羊毛大衣',
  '三便士的冷黑咖啡',
  '未寄出的旧岁信笺',
  '削铅笔掉落的木屑',
];

const CREDIT_ITEMS = [
  '脑海未成形的诗行',
  '暮色里电车的钢轮声',
  '墨水在道林纸上洇开',
  '雨水敲打百叶窗',
  '面对虚空的清醒自由',
];

function PessoaLisbonWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [bodyRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [windowRef, pointer] = usePointer<HTMLDivElement>();

  const [stampVerified, setStampVerified] = useState(false);

  const toggleStamp = useCallback(() => {
    setStampVerified((prev) => !prev);
  }, []);

  const wipeX = pointer.active && !reduced ? `${(pointer.x * 100).toFixed(1)}%` : '50%';
  const wipeY = pointer.active && !reduced ? `${(pointer.y * 100).toFixed(1)}%` : '50%';

  const ledgerPhase =
    progress < 0.35
      ? '道拉多雷斯大街 · 细雨初下'
      : progress < 0.75
        ? '布店双栏账 · 借贷核算中'
        : '合拢牛皮封面 · 赤字归零';

  return (
    <div className="w20261231-03" ref={rootRef}>
      {/* HERO SECTION */}
      <header className="w20261231-03-hero">
        <div className="w20261231-03-hero-inner">
          <div className="w20261231-03-hero-text">
            <div className="w20261231-03-folio">
              <span className="w20261231-03-chop">里斯本 · 下城</span>
              <span>16:00 · 道拉多雷斯大街</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261231-03-title">{article.title}</h1>
            <p className="w20261231-03-subtitle">{article.subtitle}</p>

            <blockquote className="w20261231-03-lead">{article.excerpt}</blockquote>

            <div className="w20261231-03-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261231-03-window-frame" ref={windowRef}>
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261231-03-window-img"
              width={1344}
              height={756}
              loading="eager"
            />
            <div
              className="w20261231-03-rain-wipe"
              style={
                {
                  '--wx': wipeX,
                  '--wy': wipeY,
                } as React.CSSProperties
              }
            />
            <figcaption className="w20261231-03-window-caption">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">雨雾拭痕</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* LEDGER BALANCE BAR */}
      <aside className="w20261231-03-balance-bar" aria-label="索亚雷斯分类账平衡栏">
        <div className="w20261231-03-balance-inner">
          <div className="w20261231-03-ledger-status">
            <span>
              记账时态：<strong>{ledgerPhase}</strong>
            </span>
            <span className="w20261231-03-stamp-badge">
              {stampVerified ? '已加盖年终平衡火漆印' : '等待核算结账'}
            </span>
          </div>

          <button
            type="button"
            className="w20261231-03-ledger-btn"
            onClick={toggleStamp}
            aria-label="清点索亚雷斯的岁末账簿"
          >
            <span>{stampVerified ? '重新展开账页' : '加盖借贷平衡印戳'}</span>
          </button>
        </div>
      </aside>

      {/* BODY: DOUBLE-ENTRY LEDGER ASIDE & PROSE */}
      <section className="w20261231-03-body">
        <aside className="w20261231-03-ledger-aside" aria-label="1926年终双栏借贷簿">
          <div className="w20261231-03-ledger-sticky">
            <div className="w20261231-03-ledger-card">
              <div className="w20261231-03-card-title">
                <span>瓦斯奎兹布店年终分类账</span>
                <span>BAIXA</span>
              </div>

              <div className="w20261231-03-columns">
                <div className="w20261231-03-col">
                  <div className="w20261231-03-col-head">借方 · DEVE</div>
                  <ul className="w20261231-03-entry-list">
                    {DEBET_ITEMS.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="w20261231-03-col">
                  <div className="w20261231-03-col-head">贷方 · HAVER</div>
                  <ul className="w20261231-03-entry-list">
                    {CREDIT_ITEMS.map((item) => (
                      <li key={item}>+ {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="w20261231-03-quote-note">
                <p>
                  ‘在我的生命这本分类账里，所有的野心和爱情都在借方，而贷方始终是一片令人心碎的空白。空白是唯一不会说谎的东西。’
                </p>
              </div>
            </div>
          </div>
        </aside>

        <article className={`w20261231-03-prose book-prose ${sizeClass}`} ref={bodyRef}>
          {article.blocks.map((block, idx) => (
            <div
              key={`pes-${idx}`}
              data-step={idx}
              className={`w20261231-03-block ${activeStep === idx ? 'is-focus' : ''}`}
            >
              <Reveal as="p" variant="w20261231-03-rise" threshold={0.03}>
                {block.text}
              </Reveal>
            </div>
          ))}
        </article>
      </section>

      {/* CLOSING DESK */}
      <footer className="w20261231-03-closing-desk" aria-label="索亚雷斯窗前结语">
        <div className="w20261231-03-desk-box">
          <div className="w20261231-03-desk-label">· LIVRO DO DESASSOSSEGO ·</div>
          <p className="w20261231-03-desk-text">
            推开门，走入里斯本寒冷的雨雾里。明天我依然会翻开新的账本，依然会在白纸黑字之间，做一个一无所有却又拥有一切的国王。
          </p>
        </div>
      </footer>
    </div>
  );
}

PessoaLisbonWorld.editionMeta = {
  articleId: '20261231-03',
  editionBadge: '',
  editionTitle: '道拉多雷斯大街雨雾窗景与借贷账薄版',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default PessoaLisbonWorld;
