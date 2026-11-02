import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App, { parseRoute, routeHash } from './App';

function openOrganizer() {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /整理臨床查閱問題/ }));
}

function openExplorer() {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /直接查四份文件/ }));
}

describe('public navigator interface', () => {
  beforeEach(() => window.history.replaceState(null, '', '/'));

  it('renders the product heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('2026 ESC 文件導航');
  });

  it('shows the non-prescriptive boundary above the fold', () => {
    render(<App />);
    expect(screen.getAllByText(/不提供個別診斷/)[0]).toBeVisible();
  });

  it.each(['心衰竭', '心臟復健', '心血管疾病與慢性腎臟病', '第五版心肌梗塞通用定義'])('shows the %s module', (title) => {
    render(<App />);
    expect(screen.getByRole('heading', { name: title })).toBeVisible();
  });

  it.each(['整理臨床查閱問題', '直接查四份文件'])('offers the %s entry', (label) => {
    render(<App />);
    expect(screen.getByRole('button', { name: new RegExp(label) })).toBeEnabled();
  });

  it('opens the organizer', () => {
    openOrganizer();
    expect(screen.getByRole('heading', { name: '整理查閱問題' })).toBeVisible();
  });

  it('opens the explorer', () => {
    openExplorer();
    expect(screen.getByRole('searchbox', { name: '搜尋主題' })).toBeVisible();
  });

  it('returns home from the navigation', () => {
    openExplorer();
    fireEvent.click(screen.getByRole('link', { name: '首頁' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('2026 ESC 文件導航');
  });

  it('builds a reading checklist from selected inputs', () => {
    openOrganizer();
    fireEvent.change(screen.getByLabelText('主要文件'), { target: { value: 'cvd-ckd' } });
    fireEvent.change(screen.getByLabelText('照護情境'), { target: { value: 'inpatient' } });
    fireEvent.click(screen.getByRole('checkbox', { name: '跨專業合作與轉介' }));
    fireEvent.click(screen.getByRole('button', { name: '產生查閱清單' }));
    expect(screen.getByRole('heading', { name: '查閱問題清單' })).toBeVisible();
  });

  it('shows the urgent Safety Gate before the checklist', () => {
    openOrganizer();
    fireEvent.click(screen.getByRole('radio', { name: '目前仍有胸部不適：是' }));
    fireEvent.click(screen.getByRole('button', { name: '產生查閱清單' }));
    expect(screen.getByRole('heading', { name: /先依院內急症流程/ })).toBeVisible();
  });

  it('keeps unanswered Safety Gate inputs unknown', () => {
    openOrganizer();
    fireEvent.click(screen.getByRole('button', { name: '產生查閱清單' }));
    expect(screen.getByRole('heading', { name: '安全資訊仍不完整' })).toBeVisible();
  });

  it('filters explorer topics by text', () => {
    openExplorer();
    fireEvent.change(screen.getByRole('searchbox', { name: '搜尋主題' }), { target: { value: '尿液' } });
    const results = screen.getByRole('region', { name: '搜尋結果' });
    expect(within(results).getAllByRole('article')).toHaveLength(1);
  });

  it('filters explorer topics by document', () => {
    openExplorer();
    fireEvent.change(screen.getByLabelText('文件篩選'), { target: { value: 'cardiac-rehab' } });
    expect(screen.getByText('顯示 6 個主題')).toBeVisible();
  });

  it('uses safe external-link attributes', () => {
    render(<App />);
    const link = screen.getAllByRole('link', { name: /開啟 ESC 官方頁面/ })[0];
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer noopener');
  });

  it('does not collect patient identifiers', () => {
    openOrganizer();
    expect(screen.queryByLabelText(/姓名|病歷號/)).not.toBeInTheDocument();
  });

  it('shows non-affiliation in the footer', () => {
    render(<App />);
    expect(screen.getByRole('contentinfo')).toHaveTextContent('非 ESC 官方產品');
  });

  it('provides a print action after checklist generation', () => {
    openOrganizer();
    fireEvent.click(screen.getByRole('button', { name: '產生查閱清單' }));
    expect(screen.getByRole('button', { name: '列印查閱清單' })).toBeEnabled();
  });

  it('updates the Safety Gate live after a red flag is added', () => {
    openOrganizer();
    fireEvent.click(screen.getByRole('button', { name: '產生查閱清單' }));
    expect(screen.getByRole('heading', { name: '安全資訊仍不完整' })).toBeVisible();
    fireEvent.click(screen.getByRole('radio', { name: '昏厥或倒下：是' }));
    expect(screen.getByRole('heading', { name: /先依院內急症流程/ })).toBeVisible();
    expect(screen.queryByRole('heading', { name: '安全資訊仍不完整' })).not.toBeInTheDocument();
  });

  it('clears every organizer input', () => {
    openOrganizer();
    fireEvent.change(screen.getByLabelText('主要文件'), { target: { value: 'cvd-ckd' } });
    fireEvent.click(screen.getByRole('radio', { name: '目前仍有胸部不適：是' }));
    fireEvent.click(screen.getByRole('button', { name: '產生查閱清單' }));
    fireEvent.click(screen.getByRole('button', { name: '清除所有輸入' }));
    expect(screen.getByLabelText('主要文件')).toHaveValue('');
    expect(screen.getByRole('radio', { name: '目前仍有胸部不適：未知' })).toBeChecked();
    expect(screen.queryByRole('heading', { name: '查閱問題清單' })).not.toBeInTheDocument();
  });

  it('records the current view in the URL hash', () => {
    openExplorer();
    expect(window.location.hash).toBe('#/explorer');
  });

  it('opens the explorer pre-filtered from a module card', () => {
    render(<App />);
    fireEvent.click(within(screen.getByRole('heading', { name: '心衰竭' }).closest('article')!).getByRole('button', { name: /查看 6 張導覽卡/ }));
    expect(screen.getByLabelText('文件篩選')).toHaveValue('heart-failure');
    expect(window.location.hash).toBe('#/explorer/heart-failure');
  });

  it('restores the explorer filter from the URL', () => {
    window.history.replaceState(null, '', '/#/explorer/mi-definition');
    render(<App />);
    expect(screen.getByLabelText('文件篩選')).toHaveValue('mi-definition');
    expect(screen.getByText('顯示 6 個主題')).toBeVisible();
  });

  it('finds every heart-failure card by the document name', () => {
    openExplorer();
    fireEvent.change(screen.getByRole('searchbox', { name: '搜尋主題' }), { target: { value: '心衰竭' } });
    expect(screen.getByText('顯示 7 個主題')).toBeVisible();
  });

  it('links to all ESC guidelines from the empty state', () => {
    openExplorer();
    fireEvent.change(screen.getByRole('searchbox', { name: '搜尋主題' }), { target: { value: 'zzz-no-match' } });
    expect(screen.getByRole('link', { name: /前往 ESC 全部臨床指引/ })).toHaveAttribute('href', expect.stringContaining('all-esc-practice-guidelines'));
  });

  it('labels external links as leaving the site', () => {
    render(<App />);
    expect(screen.getAllByRole('link', { name: /開啟 ESC 官方頁面/ })[0]).toHaveAccessibleName(/另開新視窗/);
  });
});

describe('teaching tabs', () => {
  beforeEach(() => window.history.replaceState(null, '', '/'));

  it.each([
    ['示範病例', '#/cases'],
    ['考題', '#/quiz'],
    ['心智圖', '#/map'],
  ])('opens %s from the navigation', (label, hash) => {
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: label }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(label);
    expect(window.location.hash).toBe(hash);
  });

  it('opens the quiz from the home page', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^考題/ }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('考題');
  });

  it('restores a teaching tab from the URL', () => {
    window.history.replaceState(null, '', '/#/map');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('心智圖');
  });

  it('states the teaching boundary on teaching tabs', () => {
    window.history.replaceState(null, '', '/#/cases');
    render(<App />);
    expect(screen.getByRole('note')).toHaveTextContent('病例皆為虛構');
  });

  it('shows six cases with collapsed answers', () => {
    window.history.replaceState(null, '', '/#/cases');
    const { container } = render(<App />);
    expect(container.querySelectorAll('.case-card')).toHaveLength(6);
    expect(container.querySelectorAll('details[open]')).toHaveLength(0);
  });

  it('grades an answer, locks the question and can reset', () => {
    window.history.replaceState(null, '', '/#/quiz');
    render(<App />);
    const options = within(screen.getByRole('group', { name: '第 1 題選項' }));
    fireEvent.click(options.getByRole('button', { name: /HFrEF/ }));
    expect(screen.getByText('已答 1 / 20 題，答對 1 題')).toBeVisible();
    expect(options.getByRole('button', { name: /HFpEF/ })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: '重新作答' }));
    expect(screen.getByText('已答 0 / 20 題，答對 0 題')).toBeVisible();
    expect(options.getByRole('button', { name: /HFpEF/ })).toBeEnabled();
  });

  it('reveals the right answer after a wrong choice', () => {
    window.history.replaceState(null, '', '/#/quiz');
    render(<App />);
    fireEvent.click(within(screen.getByRole('group', { name: '第 1 題選項' })).getByRole('button', { name: /HFmrEF/ }));
    expect(screen.getByText('答案是 B')).toBeVisible();
    expect(screen.getByText('已答 1 / 20 題，答對 0 題')).toBeVisible();
  });

  it('collapses and reopens a mind map branch', () => {
    window.history.replaceState(null, '', '/#/map');
    render(<App />);
    const branch = screen.getByRole('button', { name: 'Screen' });
    expect(branch).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('至少每年複檢')).toBeVisible();
    fireEvent.click(branch);
    expect(branch).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('至少每年複檢')).not.toBeInTheDocument();
    fireEvent.click(branch);
    expect(screen.getByText('至少每年複檢')).toBeVisible();
  });

  it('collapses a whole document tree in the mind map', () => {
    window.history.replaceState(null, '', '/#/map');
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '心臟復健' }));
    expect(screen.queryByRole('button', { name: '適應症' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Screen' })).toBeVisible();
  });

  it('collapses and expands the whole mind map at once', () => {
    window.history.replaceState(null, '', '/#/map');
    const { container } = render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '全部收合' }));
    expect(container.querySelectorAll('.map-leaves')).toHaveLength(0);
    expect(container.querySelectorAll('.map-branch')).toHaveLength(20);
    fireEvent.click(screen.getByRole('button', { name: '全部展開' }));
    expect(container.querySelectorAll('.map-leaves')).toHaveLength(20);
  });

  it('does not write answers to browser storage', () => {
    window.history.replaceState(null, '', '/#/quiz');
    render(<App />);
    fireEvent.click(within(screen.getByRole('group', { name: '第 2 題選項' })).getAllByRole('button')[0]);
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });
});

describe('hash routes', () => {
  it.each([
    ['', 'home', 'all'],
    ['#/', 'home', 'all'],
    ['#/organizer', 'organizer', 'all'],
    ['#/explorer', 'explorer', 'all'],
    ['#/cases', 'cases', 'all'],
    ['#/quiz', 'quiz', 'all'],
    ['#/map', 'map', 'all'],
    ['#/explorer/cvd-ckd', 'explorer', 'cvd-ckd'],
    ['#/explorer/not-a-document', 'explorer', 'all'],
    ['#/unknown', 'home', 'all'],
    ['#main-content', 'home', 'all'],
  ])('parses %s', (hash, view, filter) => {
    expect(parseRoute(hash)).toEqual({ view, filter });
  });

  it('round-trips explorer filters', () => {
    expect(parseRoute(routeHash('explorer', 'cardiac-rehab'))).toEqual({ view: 'explorer', filter: 'cardiac-rehab' });
  });
});
