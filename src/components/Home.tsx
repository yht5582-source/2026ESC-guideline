import { cases, quizQuestions } from '../data/teaching';
import { documents, scopeStatements, topics } from '../data/documents';
import type { DocumentFilter } from '../domain/search';
import ExternalLink from './ExternalLink';

interface HomeProps {
  onOpenOrganizer: () => void;
  onOpenExplorer: (filter?: DocumentFilter) => void;
  onOpenTeaching: (view: 'cases' | 'quiz' | 'map') => void;
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home({ onOpenOrganizer, onOpenExplorer, onOpenTeaching }: HomeProps) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="edition-label">CONSERVATIVE PUBLIC EDITION · 2026</p>
          <h1 tabIndex={-1}>2026 ESC 文件導航</h1>
          <p className="hero-lead">把臨床問題整理成清楚的查閱路徑，再回到 ESC 官方文件核對正式內容。</p>
          <div className="scope-banner" role="note">
            <strong>使用邊界</strong>
            <span>{scopeStatements.nonPrescriptive}</span>
          </div>
        </div>
        <div className="entry-grid" aria-label="開始使用">
          <button type="button" className="entry-card entry-primary" onClick={onOpenOrganizer}>
            <span className="entry-index">01</span>
            <span className="entry-title">整理臨床查閱問題</span>
            <span className="entry-description">先過 Safety Gate，再建立不含治療指示的閱讀清單。</span>
            <span className="entry-action">開始整理 <ArrowIcon /></span>
          </button>
          <button type="button" className="entry-card entry-secondary" onClick={() => onOpenExplorer()}>
            <span className="entry-index">02</span>
            <span className="entry-title">直接查四份文件</span>
            <span className="entry-description">依主題或關鍵字搜尋本站原創導覽卡。</span>
            <span className="entry-action">開啟速查 <ArrowIcon /></span>
          </button>
        </div>
      </section>

      <section className="modules-section" aria-labelledby="modules-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">FOUR DOCUMENTS</p>
            <h2 id="modules-title">四份文件，一個清楚入口</h2>
          </div>
          <p>本站只提供主題層級導覽。正式內容、用語與臨床應用皆以官方原始文件為準。</p>
        </div>
        <div className="module-grid">
          {documents.map((document, index) => (
            <article className="module-card" key={document.id} style={{ '--accent': document.accent } as React.CSSProperties}>
              <div className="module-number">0{index + 1}</div>
              <h3>{document.title}</h3>
              <p>{document.summary}</p>
              <ul className="focus-list" aria-label={`${document.title}查閱面向`}>
                {document.focuses.slice(0, 3).map((focus) => <li key={focus}>{focus}</li>)}
              </ul>
              <div className="module-actions">
                <ExternalLink href={document.officialUrl}>開啟 ESC 官方頁面：{document.title}</ExternalLink>
                <button type="button" className="module-topics" onClick={() => onOpenExplorer(document.id)}>
                  查看 {topics.filter((topic) => topic.documentId === document.id).length} 張導覽卡 <ArrowIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="modules-section teach-section" aria-labelledby="teach-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">LEARN</p>
            <h2 id="teach-title">用病例與考題學四份文件</h2>
          </div>
          <p>{scopeStatements.teaching}</p>
        </div>
        <div className="teach-grid">
          <button type="button" className="teach-link" onClick={() => onOpenTeaching('cases')}>
            <strong>示範病例</strong><span>{cases.length} 個虛構病例，逐步展開解析。</span><ArrowIcon />
          </button>
          <button type="button" className="teach-link" onClick={() => onOpenTeaching('quiz')}>
            <strong>考題</strong><span>{quizQuestions.length} 題，含基礎與高階，附解析與來源。</span><ArrowIcon />
          </button>
          <button type="button" className="teach-link" onClick={() => onOpenTeaching('map')}>
            <strong>心智圖</strong><span>四份文件的重點結構，一頁複習。</span><ArrowIcon />
          </button>
        </div>
      </section>
    </>
  );
}
