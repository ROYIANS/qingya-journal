import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Reveal, readerSizeClass, useMounted, useReducedMotion, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261228-03.css';

interface InspectionSpec {
  code: string;
  station: string;
  metric: string;
  stampTitle: string;
  stampSub: string;
  threshold: number;
}

const INSPECTION_ITEMS: InspectionSpec[] = [
  {
    code: 'QC-01',
    station: '工位 #07 · 入列自检',
    metric: '50 Hz 无影荧光灯 · 第 1000 次咬合',
    stampTitle: '已入列',
    stampSub: 'UNIT #70,000',
    threshold: 0.05,
  },
  {
    code: 'QC-02',
    station: '第三十七号补充通告',
    metric: '生鸡蛋 53.5 g · 犹豫容差 160–240 ms',
    stampTitle: '规程锁定',
    stampSub: '±40 ms 容差',
    threshold: 0.22,
  },
  {
    code: 'QC-03',
    station: '主管巡视 · 日内瓦纪录',
    metric: '全球四千家通讯社通稿已发',
    stampTitle: '纪录生效',
    stampSub: '70,000 台',
    threshold: 0.39,
  },
  {
    code: 'QC-04',
    station: '游标卡尺复测 · 附录 B',
    metric: '实测 3.48 mm (+0.03 mm) · 偏转 1.2°',
    stampTitle: '驳回异议',
    stampSub: '肉身超差',
    threshold: 0.56,
  },
  {
    code: 'QC-05',
    station: '伺服扭矩闭环抓握',
    metric: '十二枚微型伺服电机 · 实测延迟 200 ms',
    stampTitle: '合格',
    stampSub: '200 ms 精准犹豫',
    threshold: 0.74,
  },
  {
    code: 'QC-06',
    station: '包装长廊 · 高速摄影监控',
    metric: '禁止咀嚼 · 等待第 70,001 台',
    stampTitle: '继续待检',
    stampSub: 'NEXT #70,001',
    threshold: 0.88,
  },
];

function RubberPalmInspectionWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [beltRef, beltProgress] = useSpanProgress<HTMLElement>();
  const [manualStamps, setManualStamps] = useState<Record<number, boolean>>({});
  const [hesitationPhase, setHesitationPhase] = useState<'idle' | 'measuring' | 'passed'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleToggleStamp = useCallback((idx: number) => {
    setManualStamps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }, []);

  const handleRunHesitation = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    if (reducedMotion) {
      setHesitationPhase('passed');
      return;
    }
    setHesitationPhase('measuring');
    timerRef.current = window.setTimeout(() => {
      setHesitationPhase('passed');
      timerRef.current = null;
    }, 200);
  }, [reducedMotion]);

  const progress = mounted && !reducedMotion ? beltProgress : 0.85;
  const rollerOffset = Math.round(progress * 420);
  const currentUnit = 69994 + Math.min(6, Math.round(progress * 6));

  const beltStyle = {
    '--belt-offset': `${rollerOffset}px`,
  } as CSSProperties;

  return (
    <div className="w20261228-03">
      {/* HERO: Sterile Industrial Inspection Report Cover */}
      <header className="w20261228-03-hero">
        <div className="w20261228-03-hero-inner">
          {/* Official Dossier Specification Grid */}
          <div className="w20261228-03-spec-bar tabular-nums">
            <div className="w20261228-03-spec-cell">
              <span className="w20261228-03-spec-k">检验单号</span>
              <span className="w20261228-03-spec-v">QC-2026-W03-70000</span>
            </div>
            <div className="w20261228-03-spec-cell">
              <span className="w20261228-03-spec-k">车间 / 工位</span>
              <span className="w20261228-03-spec-v">第三测试车间 · #07 (J.K.)</span>
            </div>
            <div className="w20261228-03-spec-cell">
              <span className="w20261228-03-spec-k">标准犹豫窗口</span>
              <span className="w20261228-03-spec-v">160 ms – 240 ms</span>
            </div>
            <div className="w20261228-03-spec-cell">
              <span className="w20261228-03-spec-k">体裁分类</span>
              <span className="w20261228-03-spec-v">{article.genre}</span>
            </div>
          </div>

          <div className="w20261228-03-hero-grid">
            <div className="w20261228-03-hero-copy">
              <div className="w20261228-03-circular-tag">
                年终督导委员会 · 第三十七号补充通告
              </div>
              <h1 className="w20261228-03-title">{article.title}</h1>
              <p className="w20261228-03-subtitle">{article.subtitle}</p>

              <p className="w20261228-03-excerpt">{article.excerpt}</p>

              <div className="w20261228-03-byline">
                <span>仿 {article.inspiredAuthor}</span>
                <span>·</span>
                <span>{article.inspiredWork}</span>
                <span>·</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>

            <figure className="w20261228-03-plate">
              <div className="w20261228-03-steel-frame">
                <img
                  src={resolveAssetPath(article.image)}
                  alt={article.imageCaption || article.title}
                  className="w20261228-03-hero-img"
                />
                <span className="w20261228-03-plate-stamp" aria-hidden="true">
                  物理具身 #70,000
                </span>
              </div>
              {article.imageCaption && (
                <figcaption className="w20261228-03-figcaption">{article.imageCaption}</figcaption>
              )}
            </figure>
          </div>
        </div>
      </header>

      {/* CONVEYOR INSPECTION LEDGER: ALL 6 BLOCKS AS FORMAL STAMPED ROWS */}
      <section
        className="w20261228-03-ledger-section"
        ref={beltRef}
        style={beltStyle}
        aria-label="传送带质检报告单"
      >
        {/* Sticky Conveyor Belt Telemetry Header */}
        <div className="w20261228-03-conveyor-bar" aria-hidden="true">
          <div className="w20261228-03-conveyor-inner">
            <div className="w20261228-03-belt-track" />
            <div className="w20261228-03-belt-meta tabular-nums">
              <span>CONVEYOR LINE 03 · 镀锌钢托盘送入中</span>
              <span>当前机具编号：#{currentUnit.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="w20261228-03-sheet">
          {article.blocks.map((block, idx) => {
            const spec = INSPECTION_ITEMS[idx] ?? {
              code: `QC-0${idx + 1}`,
              station: '质检工位',
              metric: '常规审查',
              stampTitle: '合格',
              stampSub: 'QC PASS',
              threshold: idx * 0.15,
            };

            const autoStamped = progress >= spec.threshold;
            const isStamped = manualStamps[idx] !== undefined ? manualStamps[idx] : autoStamped;

            return (
              <Reveal
                as="article"
                key={`qc-${idx}`}
                variant="w20261228-03-reveal"
                threshold={0.01}
                className={`w20261228-03-row ${isStamped ? 'is-stamped' : ''}`}
              >
                {/* Row Header Strip */}
                <div className="w20261228-03-row-meta">
                  <div className="w20261228-03-row-left">
                    <span className="w20261228-03-code tabular-nums">{spec.code}</span>
                    <span className="w20261228-03-station">{spec.station}</span>
                  </div>
                  <span className="w20261228-03-metric tabular-nums">{spec.metric}</span>
                </div>

                {/* Two-Column Row Body: Left Prose Inspection Text + Right Rubber Stamp Cell */}
                <div className="w20261228-03-row-body">
                  <div className={`w20261228-03-prose book-prose ${sizeClass}`}>
                    <p>{block.text}</p>

                    {/* On Item 05 (Egg Grasp Climax), attach authentic 200ms hesitation calibration button */}
                    {idx === 4 && (
                      <div className="w20261228-03-egg-test">
                        <button
                          type="button"
                          className={`w20261228-03-egg-btn is-${hesitationPhase}`}
                          onClick={handleRunHesitation}
                          aria-label="执行两百毫秒模拟犹豫生鸡蛋抓握校准"
                        >
                          <span className="w20261228-03-egg-dot" aria-hidden="true" />
                          <span className="tabular-nums">
                            {hesitationPhase === 'idle' && '触发 200 ms 犹豫校准 · 递入 53.5 g 生鸡蛋'}
                            {hesitationPhase === 'measuring' && '伺服电机犹豫模拟中…… (200 ms)'}
                            {hesitationPhase === 'passed' && '实测延迟：200 ms · 蛋壳完好 · 符合规程'}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Interactive Bureaucratic Oval Stamp Column */}
                  <div className="w20261228-03-stamp-cell">
                    <button
                      type="button"
                      className={`w20261228-03-stamp-btn ${isStamped ? 'is-inked' : ''}`}
                      onClick={() => handleToggleStamp(idx)}
                      aria-pressed={isStamped}
                      aria-label={`为 ${spec.code} 加盖或复核检验印章：${spec.stampTitle}`}
                    >
                      <span className="w20261228-03-oval-seal">
                        <strong>{spec.stampTitle}</strong>
                        <small className="tabular-nums">{spec.stampSub}</small>
                      </span>
                      <span className="w20261228-03-stamp-hint">
                        {isStamped ? '瓦尔特主管签核' : '待盖检验章'}
                      </span>
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}

          {/* Official Dossier Footer Sign-off */}
          <div className="w20261228-03-dossier-footer tabular-nums">
            <span>表格归档：第三测试车间岁末质检总表</span>
            <span>下一机具入列：#70,001</span>
          </div>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261228-03-footnotes" aria-label="注释">
          <div className="w20261228-03-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

RubberPalmInspectionWorld.editionMeta = {
  articleId: '20261228-03',
  editionBadge: '',
  editionTitle: '第三测试车间工业检验报告单',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default RubberPalmInspectionWorld;
