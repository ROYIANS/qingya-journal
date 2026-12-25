import { useEffect, useRef, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const XRAY_NOTES: Record<number, string> = {
  0: 'UV 批注：黑咖啡 + 斯坦·盖茨 1960s 黑胶——标准村上春树式清晨坐标。',
  2: 'UV 批注：网友像侦探一样数动画角色的手指头，硬说画出了六根手指。',
  4: 'UV 批注：三年前品牌怕粗糙，如今品牌花两千小时把指纹摆上货架。',
  6: 'UV 批注：克林特·伊斯特伍德用一整个世纪胶片示范了“不讨好”的分量。',
  8: 'UV 批注：⚠️ 递归反讽警报——此刻正在写“机器人赞叹人类划痕”的，正是 Google Gemini 本身。',
  10: 'UV 批注：唱针落进内圈，沙、沙、沙。',
};

function VinylXrayCritiqueEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [spinning, setSpinning] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [stampCount, setStampCount] = useState(1);
  const [revealedIndices, setRevealedIndices] = useState<number[]>([2, 8]);
  const audioRef = useRef<{ ctx: AudioContext; stop: () => void } | null>(null);

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  useEffect(() => {
    return () => {
      audioRef.current?.stop();
      audioRef.current = null;
    };
  }, []);

  const toggleTurntable = () => {
    if (spinning) {
      audioRef.current?.stop();
      audioRef.current = null;
      setSpinning(false);
      return;
    }

    setSpinning(true);
    // Synthesize ultra-subtle warm vinyl crackle & soft mellow tone via Web Audio API
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        const crackle = Math.random() < 0.0018 ? (Math.random() * 2 - 1) * 0.22 : 0;
        const hiss = (Math.random() * 2 - 1) * 0.008;
        data[i] = hiss + crackle;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400;

      const gain = ctx.createGain();
      gain.gain.value = 0.25;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      audioRef.current = {
        ctx,
        stop: () => {
          try {
            noise.stop();
            void ctx.close();
          } catch {
            // ignore audio teardown errors
          }
        },
      };
    } catch {
      // Visual turntable still spins cleanly if browser blocks audio
    }
  };

  const toggleParagraphXray = (idx: number) => {
    setRevealedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const isIronyStamped = stampCount % 2 === 0;

  return (
    <div className={`exp-vinyl-page ${xrayMode ? 'is-xray' : ''}`}>
      {/* Avant-garde Swiss Broadsheet Masthead + Working Vinyl Turntable */}
      <header className="exp-broadsheet-head">
        <div className="exp-broadsheet-top">
          <div className="exp-broadsheet-left">
            <div className="exp-mono-kicker">
              CULTURAL CRITIQUE · BROADSHEET · 仿 {article.inspiredAuthor}
            </div>
            <h1 className="exp-broadsheet-title">{article.title}</h1>
            <p className="exp-grand-sub">{article.subtitle}</p>

            {/* Interactive Experimental Control Strip */}
            <div className="exp-control-ribbon">
              <button
                type="button"
                className={`exp-action-pill ${xrayMode ? 'active' : ''}`}
                onClick={() => setXrayMode((v) => !v)}
              >
                {xrayMode ? '◉ 紫外人味透视：开启中' : '◎ 开启「AI / 人味」紫外透视'}
              </button>
              <button
                type="button"
                className="exp-action-pill"
                onClick={() => setStampCount((c) => c + 1)}
              >
                敲一枚认证印章（第 {stampCount} 枚）
              </button>
            </div>
          </div>

          {/* Interactive SVG Vinyl Turntable */}
          <div className="exp-turntable-card">
            <button
              type="button"
              className="exp-turntable-btn"
              onClick={toggleTurntable}
              aria-pressed={spinning}
              title="点击落针播放黑胶沙沙底噪"
            >
              <div className={`exp-vinyl-platter ${spinning ? 'spinning' : ''}`}>
                <div className="exp-vinyl-grooves" />
                <div className="exp-vinyl-label">
                  <span>33⅓</span>
                  <small>GETZ</small>
                </div>
              </div>
              <div className={`exp-tonearm ${spinning ? 'engaged' : ''}`} aria-hidden="true" />
            </button>
            <div className="exp-turntable-caption">
              {spinning ? '唱针已落 · 正在旋转（轻触抬针）' : '轻触唱盘落针 · 斯坦·盖茨 1960s'}
            </div>
          </div>
        </div>

        {/* Dynamic Rubber Stamp Banner */}
        <div className="exp-stamp-strip">
          <span className={`exp-stamped-mark ${isIronyStamped ? 'ironic' : ''}`}>
            {isIronyStamped
              ? 'CERTIFIED 100% AI · 本文由 Gemini 生成'
              : 'CERTIFIED 100% HUMAN · 绝无AI参与'}
          </span>
          <span className="exp-stamp-counter tabular-nums">
            印章编号 #{String(stampCount).padStart(3, '0')} ·{' '}
            {xrayMode ? '悬停或点击高亮段可看紫外批注' : '点上方「敲印章」翻转声明'}
          </span>
        </div>
      </header>

      {/* Two-Column Broadsheet Flow with UV X-Ray Annotations */}
      <article className={`ed-critique-cols book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 6).map((b, idx) => {
          const note = XRAY_NOTES[idx];
          const isOpen = xrayMode && note && revealedIndices.includes(idx);
          return (
            <div
              key={`b1-${idx}`}
              className={`exp-xray-block ${xrayMode && note ? 'has-note' : ''}`}
              onClick={xrayMode && note ? () => toggleParagraphXray(idx) : undefined}
            >
              <p className={idx === 0 ? 'ed-dropcap' : undefined}>{b.text}</p>
              {isOpen && <div className="exp-uv-callout">{note}</div>}
            </div>
          );
        })}
      </article>

      {/* Oversized Magazine Pull Quote */}
      <blockquote className="exp-giant-quote">
        <p>
          “一个在唱片店打工的机器人，一边擦拭着黑胶上的灰尘，一边由衷赞叹：人类手指留下的划痕，听起来真不错呀。”
        </p>
      </blockquote>

      {/* Asymmetric Plate + Concluding Columns */}
      <div className="ed-critique-split">
        <div className={`book-prose ${sizeClass}`}>
          {article.blocks.slice(6).map((b, i) => {
            const idx = i + 6;
            const note = XRAY_NOTES[idx];
            const isOpen = xrayMode && note && revealedIndices.includes(idx);
            return (
              <div
                key={`b2-${idx}`}
                className={`exp-xray-block ${xrayMode && note ? 'has-note' : ''}`}
                onClick={xrayMode && note ? () => toggleParagraphXray(idx) : undefined}
              >
                <p>{b.text}</p>
                {isOpen && <div className="exp-uv-callout">{note}</div>}
              </div>
            );
          })}
        </div>

        <figure className="ed-critique-plate">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            className="plate-img"
          />
          <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
        </figure>
      </div>
    </div>
  );
}

VinylXrayCritiqueEdition.editionMeta = {
  articleId: '20261225-02',
  editionBadge: '黑胶画报',
  editionTitle: '可播放黑胶唱盘与紫外透视画报',
};

export default VinylXrayCritiqueEdition;
