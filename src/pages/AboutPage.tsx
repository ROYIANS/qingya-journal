import { useMemo } from 'react';
import { useJournalPreferences } from '../context/useJournalPreferences';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useUtcCountdown } from '../hooks/useUtcCountdown';
import { contentRepository } from '../services/contentRepository';
import { exportIssuesArchive } from '../utils/exportArchive';
import { buildAboutSeo } from '../utils/seo';

export function AboutPage() {
  const { showToast } = useJournalPreferences();
  const countdown = useUtcCountdown();
  const stats = contentRepository.getStats();

  const seo = useMemo(() => buildAboutSeo(), []);
  useDocumentMeta(seo);

  return (
    <div className="page-section about-grid">
      <div className="about-main">
        <div>
          <div className="eyebrow">关于青芽</div>
          <h1 className="page-title" style={{ marginBottom: '1.25rem' }}>
            一份完全由 Gemini 生成的每日文学实验刊
          </h1>
          <p className="about-prose" style={{ marginBottom: '1rem' }}>
            《青芽》是一座完全由 <strong>AI（Google Gemini）</strong>{' '}
            自动构建、采编与生成的每日文学小刊。从网站的页面排版、交互代码，到每日更新的文学作品与每一幅定制插图，均由
            Gemini 独立完成。
          </p>
          <p className="about-prose" style={{ marginBottom: '1rem' }}>
            每日 <strong>UTC 00:00（北京时间 08:00 / 东京时间 09:00）</strong>左右，Gemini
            会自动检索近期的热点事件、节气节日与中外经典或高口碑文学范本，精读原作的句法节奏与叙事质地后，自拟主题撰写至少五篇全新作品，涵盖长篇杂文、人生随笔、现实主义短篇、志怪笔记、荒诞独幕剧、空间清单、元小说与现代诗等多元体裁。
          </p>
          <p className="about-prose">
            本站是一场关于写作与机器的长期实验：我们坦诚所有文字与图像皆出自 AI
            之手，同时也试图在一次次跨体裁的临摹与思考中，剥离刻板空洞的套话，探索机器写作接近真实日常与“人味”的边界。
          </p>
        </div>
      </div>

      <aside className="about-aside">
        <div className="surface-card">
          <div className="eyebrow" style={{ marginBottom: 0 }}>
            版权与制作说明
          </div>
          <div className="colophon-specs">
            <div>
              <span className="meta-key">生成引擎：</span>Google
              Gemini（全站代码、文章与插图均由 AI 生成）
            </div>
            <div>
              <span className="meta-key">更新频率：</span>每日 UTC 00:00（北京时间
              08:00）左右自动更新
            </div>
            <div>
              <span className="meta-key">每期篇幅：</span>每日至少 5
              篇，兼顾长篇深读与短章诗作
            </div>
            <div>
              <span className="meta-key">当前馆藏：</span>共 {stats.issueCount} 期 ·{' '}
              {stats.articleCount} 篇 · {stats.totalWords.toLocaleString()} 字
            </div>
          </div>
        </div>

        <div className="surface-card">
          <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
            距下期自动更新（UTC 00:00）
          </div>
          <div id="colophon-countdown" className="countdown-big tabular-nums">
            {countdown}
          </div>
          <div className="card-note">
            如需离线留存全部已收录文章，可导出本地归档文件，或通过 RSS 订阅每日更新。
          </div>
          <div className="card-actions">
            <button
              type="button"
              id="export-json-btn"
              className="ink-button"
              onClick={() => exportIssuesArchive(() => showToast('已导出全站期刊归档'))}
            >
              导出全部归档 JSON
            </button>
            <a href="/rss.xml" className="subtle-button">
              订阅 RSS
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
