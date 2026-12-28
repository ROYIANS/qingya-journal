import { resolveAssetPath } from "../../utils/text";
import type { ExperimentalEditionProps } from "../types";

interface ManuscriptSection {
  num: string;
  heading: string;
  paragraphs: string[];
}

function parseManuscript(
  blocks: ExperimentalEditionProps["article"]["blocks"],
): ManuscriptSection[] {
  const sections: ManuscriptSection[] = [];
  let current: ManuscriptSection = {
    num: "PROOEMIUM",
    heading: "导论：水力宫殿底层的暗室",
    paragraphs: [],
  };

  for (const b of blocks) {
    if (b.type === "section") {
      if (current.paragraphs.length > 0) {
        sections.push(current);
      }
      const match = b.text.match(/^([一二三四五六七八九十]+)[、.．\s]*(.*)/);
      const romanNumerals: Record<string, string> = {
        一: "SECTIO I",
        二: "SECTIO II",
        三: "SECTIO III",
        四: "SECTIO IV",
      };
      const numLabel = match ? romanNumerals[match[1]] || match[1] : "SECTIO";
      const heading = match ? match[2] : b.text;
      current = {
        num: numLabel,
        heading,
        paragraphs: [],
      };
    } else {
      current.paragraphs.push(b.text);
    }
  }

  if (current.paragraphs.length > 0) {
    sections.push(current);
  }

  return sections;
}

function HydraulicArchiveChamberWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === "sm"
      ? "reader-sm"
      : fontSize === "lg"
        ? "reader-lg"
        : "reader-md";
  const sections = parseManuscript(article.blocks);

  return (
    <div className="sw-w2804">
      {/* 19th Century Archival Header */}
      <header className="sw2804-hero">
        <span className="sw2804-latin-kicker">
          BIBLIOTHECA ET ARCHIVUM HYDROTECHNICUM BONAERENSE · MS-1897-IX
        </span>
        <h1 className="sw2804-title">{article.title}</h1>
        <p className="sw2804-sub">{article.subtitle}</p>
        <div className="sw2804-meta">
          <span>仿 {article.inspiredAuthor}</span>
          <span>·</span>
          <span>{article.inspiredWork}</span>
          <span>·</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      {/* Engraved Archival Plate */}
      <div className="sw2804-stage">
        <div className="sw2804-engraving-frame">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
        </div>
        {article.imageCaption && (
          <p className="sw2804-caption">{article.imageCaption}</p>
        )}
      </div>

      {/* Scholarly Treatise Body */}
      <main className="sw2804-body">
        <article className={`sw2804-prose book-prose ${sizeClass}`}>
          {sections.map((sec, sIdx) => (
            <section key={`sec-${sIdx}`} className="sw2804-section-block">
              {sec.heading && (
                <div className="sw2804-section-header">
                  <span className="sw2804-section-num">{sec.num}</span>
                  <h2 className="sw2804-section-title">{sec.heading}</h2>
                </div>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={`p-${sIdx}-${pIdx}`}>{p}</p>
              ))}
            </section>
          ))}
        </article>
      </main>
    </div>
  );
}

HydraulicArchiveChamberWorld.editionMeta = {
  articleId: "20261228-04",
  editionBadge: "",
  editionTitle: "布宜诺斯艾利斯水力时钟手稿考据手卷",
  fullBleed: true,
  surfaceTone: "light",
};

export default HydraulicArchiveChamberWorld;
