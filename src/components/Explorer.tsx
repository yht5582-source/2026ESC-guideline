import { useMemo, useState } from 'react';
import { allGuidelinesUrl, documents } from '../data/documents';
import { searchTopics, type DocumentFilter } from '../domain/search';
import ExternalLink from './ExternalLink';

interface ExplorerProps {
  initialFilter?: DocumentFilter;
  onFilterChange?: (filter: DocumentFilter) => void;
}

export default function Explorer({ initialFilter = 'all', onFilterChange }: ExplorerProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<DocumentFilter>(initialFilter);
  const results = useMemo(() => searchTopics(query, filter), [query, filter]);

  function changeFilter(next: DocumentFilter) {
    setFilter(next);
    onFilterChange?.(next);
  }

  function clear() {
    setQuery('');
    changeFilter('all');
  }

  return (
    <section className="tool-page explorer-page" aria-labelledby="explorer-title">
      <div className="tool-intro">
        <p className="section-kicker">DOCUMENT EXPLORER</p>
        <h1 id="explorer-title" tabIndex={-1}>四份文件速查</h1>
        <p>搜尋本站原創的主題導覽；不搜尋或重現 ESC 指引全文。可用空白分隔多個關鍵字。</p>
      </div>
      <div className="search-panel" role="search">
        <label className="search-field">
          <span>搜尋主題</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Escape') setQuery(''); }}
            placeholder="例如：轉介、時間軸、資料品質"
            autoComplete="off"
          />
        </label>
        <label>
          <span>文件篩選</span>
          <select value={filter} onChange={(event) => changeFilter(event.target.value as DocumentFilter)}>
            <option value="all">全部文件</option>
            {documents.map((document) => <option value={document.id} key={document.id}>{document.title}</option>)}
          </select>
        </label>
      </div>
      <div className="results-meta">
        <strong role="status">顯示 {results.length} 個主題</strong>
        {(query || filter !== 'all') ? <button type="button" className="text-button" onClick={clear}>清除篩選</button> : null}
      </div>
      <div className="topic-grid" role="region" aria-label="搜尋結果">
        {results.length > 0 ? results.map((topic) => {
          const document = documents.find((item) => item.id === topic.documentId)!;
          return (
            <article className="topic-card" key={topic.id} style={{ '--accent': document.accent } as React.CSSProperties}>
              <div className="topic-document">{document.title}</div>
              <h2>{topic.title}</h2>
              <p>{topic.description}</p>
              <h3>帶著這些問題閱讀</h3>
              <ul>{topic.readingQuestions.map((question) => <li key={question}>{question}</li>)}</ul>
              <ExternalLink href={document.officialUrl}>開啟 ESC 官方頁面：{document.title}</ExternalLink>
            </article>
          );
        }) : (
          <div className="empty-state">
            <h2>沒有符合的導覽主題</h2>
            <p>請清除篩選，或直接前往 ESC 全部臨床指引頁面。</p>
            <div className="empty-actions">
              <button type="button" className="primary-button" onClick={clear}>清除篩選</button>
              <ExternalLink className="text-button" href={allGuidelinesUrl}>前往 ESC 全部臨床指引</ExternalLink>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
