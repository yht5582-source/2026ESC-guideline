import { useEffect, useMemo, useRef, useState } from 'react';
import { documents, scopeStatements } from '../data/documents';
import { buildReadingChecklist, careSettingLabels, interestOptions, type InterestId } from '../domain/organizer';
import { emptySafetySignals, signalLabels } from '../domain/safetyGate';
import type { CareSetting, DocumentId, SafetySignals, TernarySignal } from '../types';
import ExternalLink from './ExternalLink';
import SafetyPanel from './SafetyPanel';

function cloneEmptySignals(): SafetySignals {
  return { ...emptySafetySignals };
}

export default function Organizer() {
  const [documentId, setDocumentId] = useState<DocumentId | null>(null);
  const [careSetting, setCareSetting] = useState<CareSetting | null>(null);
  const [interests, setInterests] = useState<InterestId[]>([]);
  const [signals, setSignals] = useState<SafetySignals>(cloneEmptySignals);
  // 產生後即隨輸入即時更新，避免畫面停留在過期的 Safety Gate 結果。
  const [generatedAt, setGeneratedAt] = useState<Date | null>(null);
  const [scrollRequest, setScrollRequest] = useState(0);
  const resultsRef = useRef<HTMLDivElement>(null);
  const result = useMemo(
    () => (generatedAt ? buildReadingChecklist({ documentId, careSetting, interests, signals }) : null),
    [generatedAt, documentId, careSetting, interests, signals],
  );

  useEffect(() => {
    if (scrollRequest === 0) return;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    resultsRef.current?.scrollIntoView?.({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    resultsRef.current?.focus({ preventScroll: true });
  }, [scrollRequest]);

  function toggleInterest(id: InterestId) {
    setInterests((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function setSignal(key: keyof SafetySignals, value: TernarySignal) {
    setSignals((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setGeneratedAt(new Date());
    setScrollRequest((count) => count + 1);
  }

  function reset() {
    setDocumentId(null);
    setCareSetting(null);
    setInterests([]);
    setSignals(cloneEmptySignals());
    setGeneratedAt(null);
  }

  return (
    <section className="tool-page organizer-page" aria-labelledby="organizer-title">
      <div className="tool-intro">
        <p className="section-kicker">READING QUESTION ORGANIZER</p>
        <h1 id="organizer-title" tabIndex={-1}>整理查閱問題</h1>
        <p>不輸入姓名、病歷號或自由文字病史。輸出只是一份閱讀準備清單。</p>
      </div>

      <form className="organizer-form" onSubmit={submit}>
        <fieldset className="form-section">
          <legend><span>01</span> 查閱背景</legend>
          <div className="field-grid">
            <label>
              <span>主要文件</span>
              <select value={documentId ?? ''} onChange={(event) => setDocumentId((event.target.value || null) as DocumentId | null)}>
                <option value="">尚未選擇</option>
                {documents.map((document) => <option value={document.id} key={document.id}>{document.title}</option>)}
              </select>
            </label>
            <label>
              <span>照護情境</span>
              <select value={careSetting ?? ''} onChange={(event) => setCareSetting((event.target.value || null) as CareSetting | null)}>
                <option value="">尚未選擇</option>
                {Object.entries(careSettingLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </label>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend><span>02</span> 想查的面向</legend>
          <div className="choice-grid">
            {interestOptions.map((option) => (
              <label className="check-card" key={option.id}>
                <input type="checkbox" checked={interests.includes(option.id)} onChange={() => toggleInterest(option.id)} />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="form-section safety-inputs">
          <legend><span>03</span> 一般警訊確認</legend>
          <p className="fieldset-help">若無法確認，保留「未知」；本站不把未知視為否。</p>
          {Object.entries(signalLabels).map(([key, label]) => (
            <div className="signal-row" key={key}>
              <span>{label}</span>
              <div className="segmented-control">
                {([['是', true], ['否', false], ['未知', null]] as const).map(([text, value]) => (
                  <label key={text}>
                    <input
                      type="radio"
                      name={key}
                      aria-label={`${label}：${text}`}
                      checked={signals[key as keyof SafetySignals] === value}
                      onChange={() => setSignal(key as keyof SafetySignals, value)}
                    />
                    <span>{text}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </fieldset>

        <div className="form-actions">
          <button className="primary-button" type="submit">{result ? '重新產生並捲至結果' : '產生查閱清單'}</button>
          <button className="text-button" type="button" onClick={reset}>清除所有輸入</button>
        </div>
      </form>

      {result ? (
        <div className="organizer-results" ref={resultsRef} tabIndex={-1} aria-label="查閱結果">
          <p className="live-note">結果會隨上方輸入即時更新。</p>
          <SafetyPanel result={result.safety} />
          <section className="checklist-panel" aria-live="polite">
            <div className="checklist-header">
              <div>
                <p className="section-kicker">READING CHECKLIST</p>
                <h2>{result.heading}</h2>
              </div>
              <span className={result.complete ? 'status-complete' : 'status-incomplete'}>{result.complete ? '資料已選擇' : '資料不完整'}</span>
            </div>
            <ol>{result.items.map((item) => <li key={item}>{item}</li>)}</ol>
            <p className="print-meta">產生時間：{generatedAt?.toLocaleString('zh-TW', { hour12: false })}　·　{scopeStatements.nonPrescriptive}　·　{scopeStatements.nonAffiliation}</p>
            <div className="result-actions">
              <ExternalLink className="primary-link" href={result.officialUrl}>{documentId ? '開啟 ESC 官方文件' : '前往 ESC 全部臨床指引'}</ExternalLink>
              <button type="button" className="text-button" onClick={() => window.print()}>列印查閱清單</button>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
