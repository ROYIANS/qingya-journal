import { useCallback, useMemo, useState } from 'react';
import { Reveal, readerSizeClass, useActiveStep, useMounted } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261228-05.css';

interface AgendaItem {
  index: number;
  code: string;
  heading: string;
  lines: string[];
  attendee: string;
  initialNote: string;
  deferralReplies: string[];
  icon: 'sparrow' | 'question' | 'ripple' | 'snow' | 'light';
}

const AGENDA_META: Omit<AgendaItem, 'index' | 'heading' | 'lines'>[] = [
  {
    code: '议题 01',
    attendee: '列席：监控镜头顶上的麻雀',
    initialNote: '麻雀尚未签字',
    deferralReplies: [
      '复议仍暂缓 · 麻雀跳开了半步',
      '复议仍暂缓 · 绿色指示灯被爪子挡住',
      '复议仍暂缓 · 拒绝进入早会日程',
    ],
    icon: 'sparrow',
  },
  {
    code: '议题 02',
    attendee: '列席：被退回的总结草稿与洋槐叶',
    initialNote: '红笔问号待议',
    deferralReplies: [
      '复议仍暂缓 · 缺乏可量化同比参照',
      '复议仍暂缓 · 关东煮发呆七分半钟无法折旧',
      '复议仍暂缓 · 枯叶拒绝入账',
    ],
    icon: 'question',
  },
  {
    code: '议题 03',
    attendee: '列席：洗碗槽水滴与三圈同心圆',
    initialNote: '重力未申请加薪',
    deferralReplies: [
      '复议仍暂缓 · 第三圈已在盆沿安静停下',
      '复议仍暂缓 · 此处不设欢呼与倒计时',
      '复议仍暂缓 · 粗海盐粒尚未溶化',
    ],
    icon: 'ripple',
  },
  {
    code: '议题 04',
    attendee: '列席：气象卫星与八十八条旧围巾',
    initialNote: '降雪概率 12.4%',
    deferralReplies: [
      '复议仍暂缓 · 其余八十八人仍在赶路',
      '复议仍暂缓 · 冰晶尚未决定落在谁的睫毛上',
      '复议仍暂缓 · 零下四度拒绝表决',
    ],
    icon: 'snow',
  },
  {
    code: '议题 05',
    attendee: '列席：五十八秒红灯与热牛奶三轮车',
    initialNote: '春天尚未鸣笛',
    deferralReplies: [
      '复议仍暂缓 · 春天不按一月一日准时签到',
      '复议仍暂缓 · 镜片白雾刚刚擦净',
      '复议仍暂缓 · 请勿催促穿棉袄的行人',
    ],
    icon: 'light',
  },
];

function AgendaGlyph({ icon }: { icon: AgendaItem['icon'] }) {
  return (
    <svg viewBox="0 0 40 40" className="w20261228-05-glyph" fill="none" aria-hidden="true">
      {icon === 'sparrow' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 26 C14 18, 22 14, 28 16 C31 17, 32 20, 30 23 C26 27, 17 28, 10 26 Z" />
          <path d="M29 17 L34 16" />
          <path d="M18 27 L17 33 M23 27 L24 33" />
        </g>
      )}
      {icon === 'question' && (
        <g stroke="#C23F36" strokeWidth="1.8" strokeLinecap="round">
          <path d="M14 14 C14 9, 26 9, 26 15 C26 19, 20 20, 20 24" />
          <circle cx="20" cy="30" r="1.4" fill="#C23F36" stroke="none" />
        </g>
      )}
      {icon === 'ripple' && (
        <g stroke="currentColor" strokeWidth="1.2">
          <circle cx="20" cy="20" r="4" />
          <circle cx="20" cy="20" r="10" opacity="0.65" />
          <circle cx="20" cy="20" r="16" opacity="0.35" />
        </g>
      )}
      {icon === 'snow' && (
        <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <line x1="20" y1="7" x2="20" y2="33" />
          <line x1="9" y1="13.5" x2="31" y2="26.5" />
          <line x1="31" y1="13.5" x2="9" y2="26.5" />
        </g>
      )}
      {icon === 'light' && (
        <g stroke="currentColor" strokeWidth="1.3">
          <rect x="13" y="6" width="14" height="28" rx="7" />
          <circle cx="20" cy="14" r="3.4" fill="#C23F36" stroke="none" />
          <circle cx="20" cy="25" r="2.6" opacity="0.35" />
        </g>
      )}
    </svg>
  );
}

function NoConclusionsMinutesWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const [ledgerRef, activeIdx] = useActiveStep<HTMLDivElement>();
  const [attempts, setAttempts] = useState<Record<number, number>>({});

  const { agendaItems, looseBlocks } = useMemo(() => {
    const items: AgendaItem[] = [];
    const loose: string[] = [];
    let current: AgendaItem | null = null;

    for (const block of article.blocks) {
      if (block.type === 'poem_gap') continue;
      if (block.type === 'section') {
        const idx = items.length;
        const meta = AGENDA_META[idx] ?? {
          code: `议题 0${idx + 1}`,
          attendee: '列席：冬日微物',
          initialNote: '仍待观察',
          deferralReplies: ['复议仍暂缓'],
          icon: 'ripple' as const,
        };
        current = {
          index: idx,
          heading: block.text,
          lines: [],
          ...meta,
        };
        items.push(current);
      } else if (current) {
        current.lines.push(block.text);
      } else {
        loose.push(block.text);
      }
    }

    return { agendaItems: items, looseBlocks: loose };
  }, [article.blocks]);

  const handleTryConclude = useCallback((idx: number) => {
    setAttempts((prev) => ({ ...prev, [idx]: (prev[idx] ?? 0) + 1 }));
  }, []);

  const totalAttempts = Object.values(attempts).reduce((sum, n) => sum + n, 0);

  return (
    <div className="w20261228-05">
      {/* HERO: Frosted Morning Assembly Minutes Header + Sparrow Plate */}
      <header className="w20261228-05-hero">
        <div className="w20261228-05-hero-inner">
          <div className="w20261228-05-minutes-bar tabular-nums">
            <span>会议纪要 · MINUTES 2026-1228-AM</span>
            <span>时间：十二月二十八日 · 礼拜一清晨</span>
            <span className="w20261228-05-status-chip">总决议：全部暂缓</span>
          </div>

          <div className="w20261228-05-hero-grid">
            <div className="w20261228-05-hero-copy">
              <div className="w20261228-05-genre-row">
                <span>{article.category}</span>
                <span aria-hidden="true">/</span>
                <span>{article.genre}</span>
              </div>

              <h1 className="w20261228-05-title">{article.title}</h1>
              <p className="w20261228-05-subtitle">{article.subtitle}</p>

              <blockquote className="w20261228-05-excerpt">
                <p>{article.excerpt}</p>
              </blockquote>

              <div className="w20261228-05-byline">
                <span>仿 {article.inspiredAuthor}</span>
                <span>·</span>
                <span>{article.inspiredWork}</span>
                <span>·</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>

            <figure className="w20261228-05-plate">
              <div className="w20261228-05-photo-card">
                <img
                  src={resolveAssetPath(article.image)}
                  alt={article.imageCaption || article.title}
                  className="w20261228-05-hero-img"
                />
              </div>
              {article.imageCaption && (
                <figcaption className="w20261228-05-figcaption">{article.imageCaption}</figcaption>
              )}
            </figure>
          </div>
        </div>
      </header>

      {/* MEETING MINUTES LEDGER: FIVE POEMS + PERMANENTLY DEFERRED CONCLUSION COLUMN */}
      <section className="w20261228-05-ledger-wrap" aria-label="晨间万物会议纪要正文">
        <div className="w20261228-05-ledger" ref={ledgerRef}>
          {/* Table Column Header */}
          <div className="w20261228-05-ledger-head">
            <div className="w20261228-05-lh-left">
              <span>议题与逐条记录（五首）</span>
              <span className="w20261228-05-lh-sub">
                {totalAttempts > 0
                  ? `已驳回 ${totalAttempts} 次过早总结请求`
                  : '点按右侧「结论」栏可尝试提前归档'}
              </span>
            </div>
            <div className="w20261228-05-lh-right">结论</div>
          </div>

          {looseBlocks.length > 0 && (
            <div className={`w20261228-05-loose book-prose ${sizeClass}`}>
              {looseBlocks.map((text, idx) => (
                <p key={`loose-${idx}`}>{text}</p>
              ))}
            </div>
          )}

          {agendaItems.map((item) => {
            const count = attempts[item.index] ?? 0;
            const noteText =
              count === 0
                ? item.initialNote
                : item.deferralReplies[(count - 1) % item.deferralReplies.length];
            const isCurrent = mounted && activeIdx === item.index;

            return (
              <div
                key={`ag-${item.index}`}
                data-step={item.index}
                className={`w20261228-05-agenda-row ${isCurrent ? 'is-current' : ''}`}
              >
                {/* Left Column: Poem Heading & Numbered Minute Lines */}
                <Reveal
                  as="article"
                  variant="w20261228-05-reveal"
                  threshold={0.01}
                  className="w20261228-05-minute-col"
                >
                  <div className="w20261228-05-agenda-meta">
                    <div className="w20261228-05-agenda-tags">
                      <span className="w20261228-05-agenda-code tabular-nums">{item.code}</span>
                      <span className="w20261228-05-attendee">{item.attendee}</span>
                    </div>
                    <AgendaGlyph icon={item.icon} />
                  </div>

                  <h2 className="w20261228-05-poem-title">{item.heading}</h2>

                  <ol className={`w20261228-05-lines book-prose ${sizeClass}`}>
                    {item.lines.map((line, lIdx) => (
                      <li key={`ln-${item.index}-${lIdx}`} className="w20261228-05-line-item">
                        <span className="w20261228-05-line-no tabular-nums" aria-hidden="true">
                          {String(lIdx + 1).padStart(2, '0')}
                        </span>
                        <p className="w20261228-05-line-text">{line}</p>
                      </li>
                    ))}
                  </ol>
                </Reveal>

                {/* Right Column: Conclusion Cell — Always stubbornly "暂缓" */}
                <div className="w20261228-05-verdict-col">
                  <button
                    type="button"
                    className={`w20261228-05-verdict-btn ${count > 0 ? 'has-nudged' : ''}`}
                    onClick={() => handleTryConclude(item.index)}
                    aria-label={`尝试为 ${item.code}《${item.heading}》下结论（当前状态：暂缓）`}
                  >
                    <span className="w20261228-05-verdict-label">结论</span>
                    <strong key={`v-${item.index}-${count}`} className="w20261228-05-verdict-word">
                      暂缓
                    </strong>
                    <span className="w20261228-05-verdict-note">{noteText}</span>
                    <span className="w20261228-05-verdict-action">
                      {count === 0 ? '尝试结案 ↺' : `第 ${count} 次复议仍暂缓`}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}

          {/* Meeting Adjournment Footer */}
          <div className="w20261228-05-adjourn">
            <span>散会说明：本纪要未附百分比与年终折线图；余下四日，听凭万物自便。</span>
            <span className="w20261228-05-adjourn-seal">休会 · 结论暂缓</span>
          </div>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261228-05-footnotes" aria-label="注释">
          <div className="w20261228-05-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

NoConclusionsMinutesWorld.editionMeta = {
  articleId: '20261228-05',
  editionBadge: '',
  editionTitle: '岁末清晨会议纪要与暂缓结论栏',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default NoConclusionsMinutesWorld;
