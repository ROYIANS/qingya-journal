import { resolveAssetPath } from "../../utils/text";
import type { ExperimentalEditionProps } from "../types";

interface PoemUnit {
  title: string;
  lines: string[];
}

function parsePoemUnits(
  blocks: ExperimentalEditionProps["article"]["blocks"],
): PoemUnit[] {
  const units: PoemUnit[] = [];
  let current: PoemUnit = {
    title: "",
    lines: [],
  };

  for (const b of blocks) {
    if (b.type === "section") {
      if (current.lines.length > 0) {
        units.push(current);
      }
      current = {
        title: b.text.replace(/^[一二三四五六七八九十]+[、.．\s]*/, ""),
        lines: [],
      };
    } else if (b.type === "poem") {
      current.lines.push(b.text);
    }
  }

  if (current.lines.length > 0) {
    units.push(current);
  }

  return units;
}

function FrostWindowPoetrySheetWorld({ article }: ExperimentalEditionProps) {
  const units = parsePoemUnits(article.blocks);

  return (
    <div className="sw-w2805">
      {/* Minimalist Frost Morning Header */}
      <header className="sw2805-hero">
        <span className="sw2805-kicker">
          NO. 009 · 岁末周一晨光 · 辛波斯卡哲思组诗
        </span>
        <h1 className="sw2805-title">{article.title}</h1>
        <p className="sw2805-sub">{article.subtitle}</p>
        <div className="sw2805-meta">
          <span>仿 {article.inspiredAuthor}</span>
          <span>·</span>
          <span>{article.inspiredWork}</span>
          <span>·</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      {/* Frost Window & Sparrow Photo */}
      <div className="sw2805-stage">
        <div className="sw2805-photo-box">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
        </div>
        {article.imageCaption && (
          <p className="sw2805-caption">{article.imageCaption}</p>
        )}
      </div>

      {/* Floating Poem Sheet Panels */}
      <main className="sw2805-poetry-body">
        {units.map((unit, idx) => (
          <article key={`poem-${idx}`} className="sw2805-poem-card">
            <div className="sw2805-poem-header">
              <span className="sw2805-frost-dot" aria-hidden="true" />
              <h2 className="sw2805-poem-title">{unit.title}</h2>
            </div>
            <div className="sw2805-poem-lines">
              {unit.lines.map((line, lIdx) => (
                <p key={`line-${idx}-${lIdx}`} className="sw2805-line">
                  {line}
                </p>
              ))}
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}

FrostWindowPoetrySheetWorld.editionMeta = {
  articleId: "20261228-05",
  editionBadge: "",
  editionTitle: "岁末霜窗麻雀与晨雾哲思诗笺",
  fullBleed: true,
  surfaceTone: "light",
};

export default FrostWindowPoetrySheetWorld;
