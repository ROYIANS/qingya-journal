import { resolveAssetPath } from "../../utils/text";
import type { ExperimentalEditionProps } from "../types";

function BasaltGravityEarthWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === "sm"
      ? "reader-sm"
      : fontSize === "lg"
        ? "reader-lg"
        : "reader-md";

  const firstHalf = article.blocks.slice(0, 4);
  const secondHalf = article.blocks.slice(4);

  return (
    <div className="sw-w2801">
      {/* Full-viewport Basalt Split Hero */}
      <header className="sw2801-hero">
        <figure className="sw2801-stage">
          <div className="sw2801-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
            />
          </div>
          {article.imageCaption && (
            <figcaption className="sw2801-caption">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        <div className="sw2801-hero-copy">
          <div className="sw2801-kicker">
            NO. 009 · MONDAY · DECEMBER 28, 2026 · 一九第七天
          </div>
          <h1 className="sw2801-title">{article.title}</h1>
          <p className="sw2801-sub">{article.subtitle}</p>
          <div className="sw2801-rust-rule" aria-hidden="true" />
          <p className="sw2801-lead">{article.excerpt}</p>
          <div className="sw2801-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {/* Part 1: Deep Basalt Stone Sheet */}
      <section className="sw2801-stone-sheet">
        <article className={`sw2801-prose book-prose ${sizeClass}`}>
          {firstHalf.map((b, i) => (
            <p
              key={`p1-${i}`}
              className={i === 0 ? "sw2801-dropcap" : undefined}
            >
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Center Monolith: The Weight of Friction & Slope */}
      <section className="sw2801-monument" aria-label="卷中沉思录">
        <div className="sw2801-monument-inner">
          <blockquote>
            爱其实并不是什么高悬在半空中的光环，爱就是重力，就是那台阶边缘对骨头和关节的硬性折磨，是你明明知道不可逆转，却依然愿意用整个肩膀把它抗住的那几秒钟。
          </blockquote>
          <cite>地坛北祭台 · 无障碍斜坡 · 丙午冬月二十清晨</cite>
        </div>
      </section>

      {/* Part 2: Closing Stone Sheet */}
      <section className="sw2801-stone-sheet">
        <article className={`sw2801-prose book-prose ${sizeClass}`}>
          {secondHalf.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

BasaltGravityEarthWorld.editionMeta = {
  articleId: "20261228-01",
  editionBadge: "",
  editionTitle: "深玄武岩石与生铁斜坡沉思录",
  fullBleed: true,
  surfaceTone: "dark",
};

export default BasaltGravityEarthWorld;
