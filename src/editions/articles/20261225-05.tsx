import { useState } from 'react';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';

interface FragmentSlip {
  numeral: string;
  time: string;
  weather: string;
  align: 'left' | 'right' | 'center';
  accent?: 'ink-drop' | 'lamp-glow';
  text: string;
}

const SLIP_META: Omit<FragmentSlip, 'text'>[] = [
  { numeral: '壹', time: '13:15', weather: '铁闸合拢', align: 'left' },
  { numeral: '贰', time: '14:00', weather: '细冷雨 · 铅灰石板', align: 'right' },
  { numeral: '叁', time: '14:40', weather: '静默旁观', align: 'left' },
  { numeral: '肆', time: '15:20', weather: '笔尖洇墨', align: 'center', accent: 'ink-drop' },
  { numeral: '伍', time: '16:05', weather: '铸铁路灯早亮', align: 'right', accent: 'lamp-glow' },
  { numeral: '陆', time: '16:40', weather: '港口与旧皮鞋', align: 'left' },
  { numeral: '柒', time: '17:15', weather: '雨停 · 一线晚霞', align: 'center' },
];

function PessoaLedgerEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [viewMode, setViewMode] = useState<'slips' | 'continuous'>('slips');

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  // Pair each section heading with its prose paragraph cleanly
  const paragraphs = article.blocks.filter((b) => b.type === 'p').map((b) => b.text);
  const slips: FragmentSlip[] = paragraphs.map((text, idx) => {
    const meta = SLIP_META[idx] ?? {
      numeral: String(idx + 1),
      time: '--:--',
      weather: '账房窗外',
      align: 'left' as const,
    };
    return { ...meta, text };
  });

  return (
    <div className="ed-pessoa">
      {/* Ledger Header + Vertical Poetic Epigraph */}
      <header className="ed-pessoa-header">
        <div className="ed-pessoa-head-left">
          <div className="ed-pessoa-rubric">
            LIVRO DO DESASSOSSEGO · 道拉多雷斯街账房 · DEC 25
          </div>
          <h1 className="ed-pessoa-title">{article.title}</h1>
          <p className="ed-pessoa-sub">
            {article.subtitle} · 仿 {article.inspiredAuthor}
          </p>
          <div className="ed-pessoa-modebar">
            <button
              type="button"
              className={`ed-persp-btn ${viewMode === 'slips' ? 'active' : ''}`}
              onClick={() => setViewMode('slips')}
            >
              散笺七纸
            </button>
            <button
              type="button"
              className={`ed-persp-btn ${viewMode === 'continuous' ? 'active' : ''}`}
              onClick={() => setViewMode('continuous')}
            >
              整卷连读
            </button>
          </div>
        </div>

        <aside className="ed-pessoa-vert" aria-hidden="true">
          一页空白的纸，和一下午不被打扰的微光。
        </aside>
      </header>

      <figure className="ed-pessoa-plate">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      {viewMode === 'slips' ? (
        <div className={`ed-slips-desk book-prose ${sizeClass}`}>
          {slips.map((slip) => (
            <section
              key={slip.numeral}
              className={`ed-slip ed-slip-${slip.align} ${
                slip.accent ? `ed-slip-${slip.accent}` : ''
              }`}
            >
              <div className="ed-slip-head">
                <span className="ed-slip-num">{slip.numeral}</span>
                <span className="ed-slip-time tabular-nums">
                  {slip.time} · {slip.weather}
                </span>
              </div>
              <p>{slip.text}</p>
              {slip.accent === 'ink-drop' && (
                <span className="ed-ink-blot" aria-hidden="true" title="深蓝墨迹" />
              )}
            </section>
          ))}
        </div>
      ) : (
        <article className={`reader-measure book-prose ${sizeClass}`}>
          {slips.map((slip) => (
            <div key={slip.numeral} style={{ marginBottom: '2.2rem' }}>
              <h2 className="section-head">
                {slip.numeral} · {slip.time}
              </h2>
              <p>{slip.text}</p>
            </div>
          ))}
        </article>
      )}
    </div>
  );
}

PessoaLedgerEdition.editionMeta = {
  articleId: '20261225-05',
  editionBadge: '实验版 · 里斯本账房七笺',
  editionTitle: '七张错落手账残笺版',
};

export default PessoaLedgerEdition;
