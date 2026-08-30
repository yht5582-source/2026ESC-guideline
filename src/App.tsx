import { useState } from 'react';
import Explorer from './components/Explorer';
import Home from './components/Home';
import Organizer from './components/Organizer';
import { scopeStatements } from './data/documents';

type View = 'home' | 'organizer' | 'explorer';

export default function App() {
  const [view, setView] = useState<View>('home');

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">跳至主要內容</a>
      <header className="site-header">
        <button className="brand" type="button" onClick={() => setView('home')} aria-label="返回首頁">
          <span className="brand-mark">26</span>
          <span><strong>ESC 文件導航</strong><small>保守公開版</small></span>
        </button>
        <nav aria-label="主要導覽">
          <button type="button" aria-current={view === 'home' ? 'page' : undefined} onClick={() => setView('home')}>首頁</button>
          <button type="button" aria-current={view === 'organizer' ? 'page' : undefined} onClick={() => setView('organizer')}>查閱整理</button>
          <button type="button" aria-current={view === 'explorer' ? 'page' : undefined} onClick={() => setView('explorer')}>文件速查</button>
        </nav>
      </header>
      <div className="global-boundary" role="note">
        <strong>非臨床決策系統</strong>
        <span>{scopeStatements.nonPrescriptive}</span>
      </div>
      <main id="main-content">
        {view === 'home' ? <Home onOpenOrganizer={() => setView('organizer')} onOpenExplorer={() => setView('explorer')} /> : null}
        {view === 'organizer' ? <Organizer /> : null}
        {view === 'explorer' ? <Explorer /> : null}
      </main>
      <footer className="site-footer">
        <div><strong>2026 ESC 文件導航</strong><p>{scopeStatements.nonAffiliation}</p></div>
        <div><strong>資料原則</strong><p>不儲存、不傳送病人資料；未知不視為陰性。</p></div>
        <div><strong>最後核對</strong><p>官方文件公開日期：2026-08-28</p></div>
      </footer>
    </div>
  );
}
