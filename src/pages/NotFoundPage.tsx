import { useMemo } from 'react';
import { Link } from 'react-router';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildNotFoundSeo } from '../utils/seo';

export function NotFoundPage() {
  const seo = useMemo(() => buildNotFoundSeo(), []);
  useDocumentMeta(seo);

  return (
    <section className="notfound-wrap">
      <div className="notfound-code">404</div>
      <h1 className="notfound-title">此页尚未入册</h1>
      <p className="notfound-desc">你访问的篇目或路径不存在，或许它尚未成稿。</p>
      <Link to="/" className="ink-button">
        返回青芽目录
      </Link>
    </section>
  );
}
