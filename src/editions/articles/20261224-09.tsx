import { useState } from 'react';
import { Reveal, readerSizeClass, useActiveStep } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-09.css';

interface TallyStage {
  digits: string;
  unit: string;
  verdict: string;
}

const TALLY_STAGES: TallyStage[] = [
  { digits: '0365', unit: '天 · 平台自动盘点', verdict: '所有装得下进度条的软件正在抢着替你总结。' },
  { digits: '0005', unit: '张 · 配色清新长图', verdict: '忍不住点开，看完又心里不大痛快。' },
  { digits: '8760', unit: '小时 · 压缩成小票', verdict: '明码标价、有据可查，却漏掉真正重要的事。' },
  { digits: '0014', unit: '遍 · 03:02 单曲循环', verdict: '软件说你藏着心事；真相是发烧 38.5℃ 睡着了。' },
  { digits: '0043', unit: '份 · 击败全市 92%', verdict: '软件封你为碳水拥护者；真相是加班懒得洗锅。' },
  { digits: '0000', unit: '次点击 · 后台无记录', verdict: '借伞、楼梯间决定、救活绿萝——算法以为从未发生。' },
  { digits: '0003', unit: '个 · 通用人格标签', verdict: '别顺着数据标签去认领自己，让渡解释权。' },
  { digits: '0000', unit: '无法抓取的真实生活', verdict: '人的生活不是库房盘点，不能由百分比盖棺定论。' },
  { digits: '0000', unit: '清零 · 泡茶自己算账', verdict: '关掉花花绿绿的总结，这份账只能自己算。' },
];

interface PropagandaPlacard {
  id: string;
  blockIndex: number;
  figure: string;
  kicker: string;
  claim: string;
  truth: string;
}

const PLACARDS: PropagandaPlacard[] = [
  {
    id: 'explorer',
    blockIndex: 0,
    figure: '300+天',
    kicker: '官方年度人格印章',
    claim: '“在理性与感性间寻找平衡的探索者”',
    truth: '实情：只是平时用来查单词和改错别字的零碎提问。',
  },
  {
    id: 'midnight',
    blockIndex: 3,
    figure: '14 遍',
    kicker: '音乐软件 · 07.19 凌晨 03:02',
    claim: '“你一定藏着什么心事吧”',
    truth: '实情：夏季感冒发烧 38.5℃，蓝牙耳机掉进枕头缝放到没电。',
  },
  {
    id: 'braised',
    blockIndex: 4,
    figure: '43 份',
    kicker: '外卖报告 · 击败全市 92% 用户',
    claim: '“碳水忠实拥护者”',
    truth: '实情：开会拖到两点或晚上八点懒得洗锅，顺手点起送价最低的一家。',
  },
];

function AnnualSummaryBroadsheetWorld({ article, fontSize }: ExperimentalEditionProps) {
  const [stepsRef, activeStep] = useActiveStep<HTMLElement>();
  const [struckIds, setStruckIds] = useState<Record<string, boolean>>({});

  const toggleStrike = (id: string) => {
    setStruckIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stage = TALLY_STAGES[Math.min(activeStep, TALLY_STAGES.length - 1)] || TALLY_STAGES[0];
  const digits = stage.digits.split('');
  const struckCount = Object.values(struckIds).filter(Boolean).length;

  return (
    <div className="w20261224-09">
      {/* Coarse Newsprint Broadsheet Hero */}
      <header className="w09-hero">
        <div className="w09-masthead-bar">
          <span>{article.issueNumber} · 十二月下旬数据盘点评论</span>
          <span className="w09-masthead-red">官方宣传数字 VS. 真实生活账本</span>
          <span>2026.12.24</span>
        </div>

        <div className="w09-hero-grid">
          <div className="w09-headline-cell">
            <div>
              <div className="w09-propaganda-strip">
                <span className="w09-giant-stat">
                  365<small>天</small>
                </span>
                <span className="w09-giant-stat">
                  8,760<small>小时</small>
                </span>
                <span className="w09-giant-stat">
                  92%<small>击败全市</small>
                </span>
                <span className="w09-stamp-tag">官方报告模板</span>
              </div>

              <h1 className="w09-title">{article.title}</h1>
              <p className="w09-subtitle">{article.subtitle}</p>
            </div>

            <div className="w09-byline">
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span>{article.genre}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w09-evidence-cell">
            <div className="w09-evidence-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w09-evidence-img"
              />
            </div>
            <figcaption className="w09-evidence-caption">
              <span className="w09-evidence-code">EVIDENCE NO.04 · 桌面实物照</span>
              <span>{article.imageCaption}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Main Broadsheet Workspace: Mechanical Hand Tally Counter + Confrontation Columns */}
      <section className="w09-layout" aria-label="机械计数器与正文对照">
        <aside className="w09-tally-rail" aria-label="老式手握计数器随阅读计数">
          <div className="w09-tally-label">TALLY COUNTER · 机械手握计数器</div>

          <div className="w09-odometer-shell" aria-live="off">
            <div className="w09-odometer-window" aria-label={`当前计数器读数 ${stage.digits}`}>
              {digits.map((d, idx) => (
                <span key={`d-${idx}`} className="w09-digit">
                  {d}
                </span>
              ))}
            </div>
            <div className="w09-odometer-unit">{stage.unit}</div>
          </div>

          <div className="w09-tally-verdict">
            <strong>现场核验：</strong>
            {stage.verdict}
          </div>

          <div className="w09-dismiss-count tabular-nums">
            已红笔划掉官方包装：{struckCount} / {PLACARDS.length}（点击正文上方红框可划除）
          </div>
        </aside>

        <article ref={stepsRef} className="w09-article">
          {article.blocks.map((block, idx) => {
            const placard = PLACARDS.find((p) => p.blockIndex === idx);
            const isThesis = idx === 1;
            const isUncountable = idx === 5;
            const isStruck = placard ? Boolean(struckIds[placard.id]) : false;

            if (isThesis) {
              return (
                <Reveal key={`b-${idx}`} variant="w09-cue" threshold={0.05}>
                  <div
                    data-step={idx}
                    className={`w09-thesis-banner book-prose ${readerSizeClass(fontSize)}`}
                  >
                    <p>{block.text}</p>
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal key={`b-${idx}`} variant="w09-cue" threshold={0.05}>
                <div data-step={idx} className="w09-block-wrap">
                  {placard && (
                    <button
                      type="button"
                      className={`w09-placard ${isStruck ? 'is-struck' : ''}`}
                      aria-pressed={isStruck}
                      aria-label={`${isStruck ? '恢复' : '用红笔划掉'}官方包装：${placard.claim}`}
                      onClick={() => toggleStrike(placard.id)}
                    >
                      <span className="w09-placard-num">{placard.figure}</span>
                      <span className="w09-placard-copy">
                        <span className="w09-placard-kicker">{placard.kicker}</span>
                        <span className="w09-placard-claim">{placard.claim}</span>
                        <span className="w09-placard-truth">{placard.truth}</span>
                      </span>
                      <span className="w09-placard-action">
                        {isStruck ? '已划除' : '红笔驳回'}
                      </span>
                    </button>
                  )}

                  {isUncountable && (
                    <div className="w09-zero-card" aria-label="后台零记录提示">
                      <span className="w09-zero-big tabular-nums">0 次点击 · 0 条消费账单</span>
                      <span className="w09-zero-desc">
                        三月雨天借伞 · 八月楼梯间决定 · 救活三年绿萝
                      </span>
                    </div>
                  )}

                  <div
                    className={`w09-prose book-prose ${readerSizeClass(fontSize)} ${idx === 0 ? 'w09-lead' : ''}`}
                  >
                    <p>{block.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <div className="w09-closing-ledger">
            <span>看完，关掉，泡一杯热茶——这份账，只能自己算。</span>
            <span className="w09-closing-stamp">仿 {article.inspiredAuthor} · 自算账本</span>
          </div>
        </article>
      </section>
    </div>
  );
}

AnnualSummaryBroadsheetWorld.editionMeta = {
  articleId: '20261224-09',
  editionBadge: '',
  editionTitle: '粗粝印刷宣传单与机械计数器版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default AnnualSummaryBroadsheetWorld;
