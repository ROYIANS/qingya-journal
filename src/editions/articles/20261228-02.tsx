import { resolveAssetPath } from "../../utils/text";
import type { ExperimentalEditionProps } from "../types";

function WarmHearthBrazierWorld({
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
    <div className="sw-w2802">
      {/* Warm Editorial Header */}
      <header className="sw2802-hero">
        <div className="sw2802-kicker">NO. 009 · 岁末风物随笔 · 汪曾祺韵致</div>
        <h1 className="sw2802-title">{article.title}</h1>
        <p className="sw2802-sub">{article.subtitle}</p>
        <div className="sw2802-meta">
          <span>仿 {article.inspiredAuthor}</span>
          <span>·</span>
          <span>{article.inspiredWork}</span>
          <span>·</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      {/* Still Life Display */}
      <div className="sw2802-stage">
        <div className="sw2802-plate-box">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
        </div>
        {article.imageCaption && (
          <p className="sw2802-caption">{article.imageCaption}</p>
        )}
      </div>

      {/* Body Prose Container */}
      <main className="sw2802-body">
        <article className={`sw2802-prose book-prose ${sizeClass}`}>
          {partOne.map((b, i) => (
            <p
              key={`p1-${i}`}
              className={i === 0 ? "sw2802-dropcap" : undefined}
            >
              {b.text}
            </p>
          ))}

          {/* Hearth Interlude */}
          <div className="sw2802-hearth-break" aria-label="岁末清欢札记">
            <blockquote>
              天地给什么，人就安心享用什么，不贪早，也不怨迟。凡物之美，全在于真味。
            </blockquote>
            <cite>高邮双黄蛋 · 浙南冬笋 · 凉水拔冻柿</cite>
          </div>

          {partTwo.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </main>
    </div>
  );
}

WarmHearthBrazierWorld.editionMeta = {
  articleId: "20261228-02",
  editionBadge: "",
  editionTitle: "暖冬炭火小炉与岁暮食单手卷",
  fullBleed: true,
  surfaceTone: "light",
};

export default WarmHearthBrazierWorld;
