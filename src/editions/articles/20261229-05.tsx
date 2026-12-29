import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

interface BrodskyPoemSection {
  numeral: string;
  title: string;
  stanzas: string[];
}

function parseBrodskySuite(
  blocks: ExperimentalEditionProps['article']['blocks'],
): BrodskyPoemSection[] {
  const sections: BrodskyPoemSection[] = [];
  let current: BrodskyPoemSection = {
    numeral: 'Ⅰ',
    title: '',
    stanzas: [],
  };

  for (const b of blocks) {
    if (b.type === 'section') {
      if (current.stanzas.length > 0) {
        sections.push(current);
      }
      const match = b.text.match(/^([ⅠⅡⅢⅣⅤVI]+)\.\s*(.*)$/);
      current = {
        numeral: match ? match[1] : '•',
        title: match ? match[2] : b.text,
        stanzas: [],
      };
    } else if (b.type === 'poem') {
      current.stanzas.push(b.text);
    }
  }

  if (current.stanzas.length > 0) {
    sections.push(current);
  }

  return sections;
}

function VenetianMarbleSonarWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm'
      ? 'reader-sm'
      : fontSize === 'lg'
        ? 'reader-lg'
        : 'reader-md';

  const sections = parseBrodskySuite(article.blocks);

  return (
    <div className="sw-w2905">
      {/* 100vw Classical Carrara Marble Colonnade Hero */}
      <header className="sw2905-hero">
        <div className="sw2905-kicker">
          NO. 010 · TUESDAY · DECEMBER 29, 2026 · JOSEPH BRODSKY SUITE
        </div>
        <h1 className="sw2905-title">{article.title}</h1>
        <p className="sw2905-sub">{article.subtitle}</p>

        <div className="sw2905-meta">
          <span>仿 {article.inspiredAuthor}</span>
          <span>·</span>
          <span>{article.inspiredWork}</span>
          <span>·</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>

        <figure className="sw2905-stage">
          <div className="sw2905-photo-box">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
            />
          </div>
          {article.imageCaption && (
            <figcaption className="sw2905-caption">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>
      </header>

      {/* Epigraph Monolith */}
      <section className="sw2905-epigraph-monolith" aria-label="卷首题铭">
        <div className="sw2905-epigraph-inner">
          <blockquote>
            钟摆不是在计算未来的长度，它只是在每一次冰冷的金属折返中，剔除那些过于冗长而虚妄的从句。
          </blockquote>
          <cite>—— 运河转角 · 冷大理石石阶与系缆桩</cite>
        </div>
      </section>

      {/* 5 Classical Movements Suite */}
      <main className="sw2905-suite">
        {sections.map((sec, idx) => (
          <section key={`sec-${idx}`} className="sw2905-movement">
            <div className="sw2905-movement-numeral" aria-hidden="true">
              {sec.numeral}
            </div>
            <div className="sw2905-movement-body">
              <h2 className="sw2905-movement-title">{sec.title}</h2>
              <div className={`sw2905-stanzas ${sizeClass}`}>
                {sec.stanzas.map((stanza, sIdx) => (
                  <div key={`s-${sIdx}`} className="sw2905-stanza">
                    {stanza.split('\n').map((line, lIdx) => (
                      <p key={`l-${lIdx}`} className="sw2905-line">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* Coda Footer Inscription */}
      <footer className="sw2905-coda">
        <div className="sw2905-coda-rule" aria-hidden="true" />
        <p className="sw2905-coda-inscription">
          ANNO DOMINI MMXXVI · DECEMBRIO XXIX · IN SILENTIO FLUMINIS
        </p>
      </footer>
    </div>
  );
}

VenetianMarbleSonarWorld.editionMeta = {
  articleId: '20261229-05',
  editionBadge: '',
  editionTitle: '冷大理石、冬日水域与干冷语法',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default VenetianMarbleSonarWorld;
