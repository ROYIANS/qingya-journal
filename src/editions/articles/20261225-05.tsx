import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const CHAPTER_STAGES = [
  { numeral: '一', time: '13:15', note: '铁闸合拢 · 阴冷白昼', tone: 'stage-1' },
  { numeral: '二', time: '14:00', note: '极细冷雨 · 铅灰石板', tone: 'stage-2' },
  { numeral: '三', time: '14:40', note: '不被邀请的旁观者', tone: 'stage-3' },
  { numeral: '四', time: '15:20', note: '第三笔洇开深蓝', tone: 'stage-4' },
  { numeral: '五', time: '16:05', note: '铸铁路灯早亮十分钟', tone: 'stage-5' },
  { numeral: '六', time: '16:40', note: '港口船票与旧皮鞋', tone: 'stage-6' },
  { numeral: '七', time: '17:15', note: '雨停 · 一线冷淡晚霞', tone: 'stage-7' },
];

function LisbonDuskMonographWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const paragraphs = article.blocks.filter((b) => b.type === 'p').map((b) => b.text);

  return (
    <div className="sw-world-05">
      {/* Pale Lead-Gray Opening Architectural Title Spread */}
      <header className="sw05-hero">
        <div className="sw05-hero-inner">
          <div className="sw05-kicker">
            LIVRO DO DESASSOSSEGO · 道拉多雷斯街 · 13:15 — 17:15
          </div>
          <h1 className="sw05-title">{article.title}</h1>
          <p className="sw05-sub">
            {article.subtitle} · 仿 {article.inspiredAuthor}
          </p>
        </div>

        <figure className="sw05-hero-plate">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          <figcaption>{article.imageCaption}</figcaption>
        </figure>
      </header>

      {/* Seven Full-Bleed Architectural Bands transitioning smoothly from 13:15 cold overcast to 17:15 twilight dusk */}
      {paragraphs.map((text, idx) => {
        const meta = CHAPTER_STAGES[idx] ?? CHAPTER_STAGES[0];
        return (
          <section key={meta.numeral} className={`sw05-band sw05-${meta.tone}`}>
            <div className="sw05-band-grid">
              <div className="sw05-giant-num" aria-hidden="true">
                {meta.numeral}
              </div>

              <div className="sw05-band-copy">
                <div className="sw05-band-meta tabular-nums">
                  <span>{meta.time}</span>
                  <span>·</span>
                  <span>{meta.note}</span>
                </div>
                <div className={`book-prose ${sizeClass}`}>
                  <p style={{ marginBottom: 0 }}>{text}</p>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

LisbonDuskMonographWorld.editionMeta = {
  articleId: '20261225-05',
  editionBadge: '',
  editionTitle: '里斯本午后至黄昏渐层建筑诗集',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default LisbonDuskMonographWorld;
