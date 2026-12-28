import { resolveAssetPath } from "../../utils/text";
import type { ExperimentalEditionProps } from "../types";

function CleanroomBionicChamberWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === "sm"
      ? "reader-sm"
      : fontSize === "lg"
        ? "reader-lg"
        : "reader-md";

  const partOne = article.blocks.slice(0, 3);
  const partTwo = article.blocks.slice(3);

  return (
    <div className="sw-w2803">
      {/* Sterile Cleanroom Header */}
      <header className="sw2803-hero">
        <div className="sw2803-hero-inner">
          <div className="sw2803-spec-bar">
            <span>STATION-07 // QC-SECTION 3</span>
            <span>·</span>
            <span>ANNUAL AUDIT NO. 70000</span>
            <span>·</span>
            <span>TOLERANCE ±0.02MM</span>
            <span>·</span>
            <span>DECEMBER 28, 2026</span>
          </div>

          <h1 className="sw2803-title">{article.title}</h1>
          <p className="sw2803-sub">{article.subtitle}</p>

          <div className="sw2803-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {/* Industrial Testing Stage */}
      <div className="sw2803-stage">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && (
          <p className="sw2803-caption">{article.imageCaption}</p>
        )}
      </div>

      {/* Audit Specification Prose Sheet */}
      <main className="sw2803-body">
        <article className={`sw2803-prose book-prose ${sizeClass}`}>
          {partOne.map((b, i) => (
            <p key={`p1-${i}`}>{b.text}</p>
          ))}

          {/* Bureaucratic Directive Memo */}
          <div className="sw2803-memo-callout" aria-label="车间补充通告">
            <div className="sw2803-memo-header">
              DIRECTIVE // 督导委员会第三十七号补充通告
            </div>
            <blockquote>
              合格的触觉并不在于机械的冷酷稳定，而在于呈现出人类在面对易碎物时特有的犹豫——但在算法上，这一犹豫的生理模拟延迟不得少于一百六十毫秒，亦不得超过二百四十毫秒。
            </blockquote>
            <cite>第三测试车间 · 触觉校准操作规程附录B</cite>
          </div>

          {partTwo.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </main>
    </div>
  );
}

CleanroomBionicChamberWorld.editionMeta = {
  articleId: "20261228-03",
  editionBadge: "",
  editionTitle: "冷光测试车间与仿生机械手审查档案",
  fullBleed: true,
  surfaceTone: "dark",
};

export default CleanroomBionicChamberWorld;
