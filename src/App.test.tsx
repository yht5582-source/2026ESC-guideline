import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

function openOrganizer() {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /整理臨床查閱問題/ }));
}

function openExplorer() {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /直接查四份文件/ }));
}

describe('public navigator interface', () => {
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
    fireEvent.click(screen.getByRole('button', { name: '首頁' }));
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
});
