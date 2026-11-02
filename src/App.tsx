import { useEffect, useRef, useState } from 'react';
import Explorer from './components/Explorer';
import Home from './components/Home';
import Organizer from './components/Organizer';
import { Cases, MindMap, Quiz } from './components/Teaching';
import { scopeStatements } from './data/documents';
import { isDocumentFilter, type DocumentFilter } from './domain/search';

export type View = 'home' | 'organizer' | 'explorer' | 'cases' | 'quiz' | 'map';

interface Route {
  view: View;
  filter: DocumentFilter;
}

interface RouteState extends Route {
  // 每次導覽遞增：回到頁首，並讓速查頁套用連結指定的文件篩選。
  visit: number;
}

// 以 hash 保存目前頁面，讓重新整理、返回鍵與書籤都能回到同一頁（GitHub Pages 不需伺服器設定）。
export function parseRoute(hash: string): Route {
  const [view, filter] = hash.replace(/^#\/?/, '').split('/');
  if (view === 'organizer' || view === 'cases' || view === 'quiz' || view === 'map') return { view, filter: 'all' };
  if (view === 'explorer') return { view: 'explorer', filter: isDocumentFilter(filter) ? filter : 'all' };
  return { view: 'home', filter: 'all' };
}

export function routeHash(view: View, filter: DocumentFilter = 'all'): string {
  if (view === 'home') return '#/';
  return view === 'explorer' && filter !== 'all' ? `#/explorer/${filter}` : `#/${view}`;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => ({ ...parseRoute(window.location.hash), visit: 0 }));
  const firstRender = useRef(true);

  useEffect(() => {
    const onHashChange = () => setRoute((current) => ({ ...parseRoute(window.location.hash), visit: current.visit + 1 }));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
  }, [route.view, route.visit]);

  function navigate(view: View, filter: DocumentFilter = 'all') {
    const hash = routeHash(view, filter);
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    setRoute((current) => ({ view, filter, visit: current.visit + 1 }));
  }

  const { view } = route;

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>跳至主要內容</a>
      <header className="site-header">
        <a className="brand" href={routeHash('home')} onClick={(event) => { event.preventDefault(); navigate('home'); }} aria-label="返回首頁">
          <span className="brand-mark" aria-hidden="true">26</span>
          <span><strong>ESC 文件導航</strong><small>保守公開版</small></span>
        </a>
        <nav aria-label="主要導覽">
          {([['home', '首頁'], ['organizer', '查閱整理'], ['explorer', '文件速查'], ['cases', '示範病例'], ['quiz', '考題'], ['map', '心智圖']] as const).map(([target, label]) => (
            <a
              key={target}
              href={routeHash(target)}
              aria-current={view === target ? 'page' : undefined}
              onClick={(event) => { event.preventDefault(); navigate(target); }}
            >{label}</a>
          ))}
        </nav>
      </header>
      <div className="global-boundary" role="note">
        <strong>非臨床決策系統</strong>
        <span>{view === 'cases' || view === 'quiz' || view === 'map' ? scopeStatements.teaching : scopeStatements.nonPrescriptive}</span>
      </div>
      <main id="main-content" tabIndex={-1}>
        {view === 'home' ? (
          <Home
            onOpenOrganizer={() => navigate('organizer')}
            onOpenExplorer={(filter) => navigate('explorer', filter)}
            onOpenTeaching={(target) => navigate(target)}
          />
        ) : null}
        {view === 'organizer' ? <Organizer /> : null}
        {view === 'explorer' ? (
          <Explorer
            key={route.visit}
            initialFilter={route.filter}
            onFilterChange={(filter) => {
              const hash = routeHash('explorer', filter);
              if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
            }}
          />
        ) : null}
        {view === 'cases' ? <Cases /> : null}
        {view === 'quiz' ? <Quiz /> : null}
        {view === 'map' ? <MindMap /> : null}
      </main>
      <footer className="site-footer">
        <div><strong>2026 ESC 文件導航</strong><p>{scopeStatements.nonAffiliation}</p></div>
        <div><strong>資料原則</strong><p>不儲存、不傳送病人資料；未知不視為陰性。</p></div>
        <div><strong>最後核對</strong><p>官方文件公開日期：2026-08-28</p></div>
      </footer>
    </div>
  );
}
