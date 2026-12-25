import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ChronoList } from '../components/ChronoList';
import { TagChip } from '../components/TagChip';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { contentRepository } from '../services/contentRepository';
import { buildTagsSeo } from '../utils/seo';

export function TagsPage() {
  const { tag: rawTagParam } = useParams<{ tag?: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeTag = rawTagParam ? decodeURIComponent(rawTagParam) : '';
  const seo = useMemo(() => buildTagsSeo(activeTag || undefined), [activeTag]);
  useDocumentMeta(seo);

  const allArticles = contentRepository.getAllArticles();
  const tagStats = contentRepository.getTagStats();
  const stats = contentRepository.getStats();

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allArticles.filter((article) => {
      const matchTag = !activeTag || article.tags.includes(activeTag);
      const matchQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.inspiredAuthor.toLowerCase().includes(query) ||
        article.genre.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.tags.some((t) => t.toLowerCase().includes(query));
      return matchTag && matchQuery;
    });
  }, [allArticles, activeTag, searchQuery]);

  const handleSelectTag = (nextTag: string) => {
    if (!nextTag || nextTag === activeTag) {
      navigate('/tags');
    } else {
      navigate(`/tags/${encodeURIComponent(nextTag)}`);
    }
  };

  return (
    <div className="page-section">
      <div className="section-header-row">
        <div>
          <div className="eyebrow">标签索引</div>
          <h1 className="page-title">
            {activeTag ? `标签：${activeTag}` : '按主题与体裁筛选'}
          </h1>
          <div className="page-stats">
            共 {stats.tagCount} 个标签 · {stats.articleCount} 篇作品 ·{' '}
            {stats.totalWords.toLocaleString()} 字
          </div>
        </div>

        <input
          id="tags-search-input"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="检索篇名、标签、作家或体裁"
          aria-label="检索篇名、标签、作家或体裁"
          className="search-input"
        />
      </div>

      <div className="tag-cloud" role="navigation" aria-label="标签云">
        <TagChip
          label="全部"
          count={allArticles.length}
          large
          active={!activeTag}
          onClick={() => handleSelectTag('')}
        />
        {tagStats.map((item) => (
          <TagChip
            key={item.name}
            label={item.name}
            count={item.count}
            large
            active={activeTag === item.name}
            onClick={() => handleSelectTag(item.name)}
          />
        ))}
      </div>

      <ChronoList
        articles={filteredArticles}
        activeTag={activeTag}
        groupByIssue={false}
        onSelectTag={handleSelectTag}
        onResetFilters={() => {
          setSearchQuery('');
          navigate('/tags');
        }}
      />
    </div>
  );
}
