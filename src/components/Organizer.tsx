import { useState } from 'react';
import { documents } from '../data/documents';
import { buildReadingChecklist, careSettingLabels, interestOptions, type InterestId, type ReadingChecklist } from '../domain/organizer';
import { emptySafetySignals, signalLabels } from '../domain/safetyGate';
import type { CareSetting, DocumentId, SafetySignals, TernarySignal } from '../types';
import SafetyPanel from './SafetyPanel';

function cloneEmptySignals(): SafetySignals {
  return { ...emptySafetySignals };
}

export default function Organizer() {
  const [documentId, setDocumentId] = useState<DocumentId | null>(null);
  const [careSetting, setCareSetting] = useState<CareSetting | null>(null);
  const [interests, setInterests] = useState<InterestId[]>([]);
  const [signals, setSignals] = useState<SafetySignals>(cloneEmptySignals);
  const [result, setResult] = useState<ReadingChecklist | null>(null);

  function toggleInterest(id: InterestId) {
    setInterests((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function setSignal(key: keyof SafetySignals, value: TernarySignal) {
    setSignals((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setResult(buildReadingChecklist({ documentId, careSetting, interests, signals }));
  }

  return (
    <section className="tool-page organizer-page" aria-labelledby="organizer-title">
      <div className="tool-intro">
        <p className="section-kicker">READING QUESTION ORGANIZER</p>
        <h1 id="organizer-title">整理查閱問題</h1>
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

        <button className="primary-button" type="submit">產生查閱清單</button>
      </form>

      {result ? (
        <div className="organizer-results">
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
            <div className="result-actions">
              <a className="primary-link" href={result.officialUrl} target="_blank" rel="noreferrer noopener">開啟 ESC 官方文件</a>
              <button type="button" className="text-button" onClick={() => window.print()}>列印查閱清單</button>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
