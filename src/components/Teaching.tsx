import { useState } from 'react';
import { documents, scopeStatements } from '../data/documents';
import { cases, mapTrees, quizQuestions } from '../data/teaching';
import type { DocumentId, QuizQuestion } from '../types';
import ExternalLink from './ExternalLink';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function documentOf(id: DocumentId) {
  return documents.find((item) => item.id === id)!;
}

function Sources() {
  return (
    <section className="teach-sources" aria-label="官方來源">
      <p>{scopeStatements.teachingSource}</p>
      <ul>
        {documents.map((document) => (
          <li key={document.id}><ExternalLink href={document.officialUrl}>開啟 ESC 官方頁面：{document.title}</ExternalLink></li>
        ))}
      </ul>
    </section>
  );
}

export function Cases() {
  return (
    <section className="tool-page" aria-labelledby="cases-title">
      <div className="tool-intro">
        <p className="section-kicker">WORKED CASES</p>
        <h1 id="cases-title" tabIndex={-1}>示範病例</h1>
        <p>{cases.length} 個虛構病例。先自己想，再展開每一步的解析。</p>
      </div>
      <div className="case-list">
        {cases.map((item, index) => (
          <article className="case-card" key={item.id} style={{ '--accent': documentOf(item.documents[0]).accent } as React.CSSProperties}>
            <p className="topic-document">病例 {index + 1} · {item.documents.map((id) => documentOf(id).title).join('、')}</p>
            <h2>{item.title}</h2>
            <p className="case-vignette">{item.vignette}</p>
            <ul className="focus-list" aria-label="病例資料">
              {item.facts.map((fact) => <li key={fact}>{fact}</li>)}
            </ul>
            <div className="case-steps">
              {item.steps.map((step, stepIndex) => (
                <details key={step.question}>
                  <summary><span>{stepIndex + 1}</span>{step.question}</summary>
                  <div className="case-answer">
                    <p><strong>{step.answer}</strong></p>
                    <ul>{step.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    <p className="source-line">來源：{step.source}</p>
                  </div>
                </details>
              ))}
            </div>
            <p className="case-takeaway"><strong>帶走一句話</strong>{item.takeaway}</p>
          </article>
        ))}
      </div>
      <Sources />
    </section>
  );
}

function QuestionCard({ question, number, chosen, onChoose }: {
  question: QuizQuestion;
  number: number;
  chosen: number | undefined;
  onChoose: (option: number) => void;
}) {
  const answered = chosen !== undefined;
  return (
    <article className="quiz-card" style={{ '--accent': documentOf(question.document).accent } as React.CSSProperties}>
      <p className="topic-document">第 {number} 題 · {documentOf(question.document).title}</p>
      <h3>{question.stem}</h3>
      <div className="quiz-options" role="group" aria-label={`第 ${number} 題選項`}>
        {question.options.map((option, index) => {
          const state = !answered ? '' : index === question.answer ? 'is-correct' : index === chosen ? 'is-wrong' : '';
          return (
            <button type="button" key={option} className={`quiz-option ${state}`} disabled={answered} aria-pressed={chosen === index} onClick={() => onChoose(index)}>
              <span>{LETTERS[index]}</span>{option}
            </button>
          );
        })}
      </div>
      {answered ? (
        <div className="quiz-feedback" role="status">
          <p><strong>{chosen === question.answer ? '答對了' : `答案是 ${LETTERS[question.answer]}`}</strong>　{question.explanation}</p>
          <p className="source-line">來源：{question.source}</p>
        </div>
      ) : null}
    </article>
  );
}

export function Quiz() {
  // 答題狀態只留在記憶體，離開頁面即清除。
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(chosen).length;
  const score = quizQuestions.filter((question) => chosen[question.id] === question.answer).length;

  const groups = [
    { level: 'basic', title: '基礎題', note: '分類與定義' },
    { level: 'advanced', title: '高階題', note: '情境判斷與建議等級' },
  ] as const;

  return (
    <section className="tool-page" aria-labelledby="quiz-title">
      <div className="tool-intro">
        <p className="section-kicker">SELF TEST</p>
        <h1 id="quiz-title" tabIndex={-1}>考題</h1>
        <p>{quizQuestions.length} 題單選題，選後立即顯示解析與來源。答案不會儲存或傳送。</p>
      </div>
      <div className="quiz-score">
        <strong role="status">已答 {answeredCount} / {quizQuestions.length} 題，答對 {score} 題</strong>
        {answeredCount > 0 ? <button type="button" className="text-button" onClick={() => setChosen({})}>重新作答</button> : null}
      </div>
      {groups.map((group) => (
        <div className="quiz-group" key={group.level}>
          <h2>{group.title}<small>{group.note}</small></h2>
          <div className="quiz-list">
            {quizQuestions.map((question, index) => question.level === group.level ? (
              <QuestionCard
                key={question.id}
                question={question}
                number={index + 1}
                chosen={chosen[question.id]}
                onChoose={(option) => setChosen((current) => ({ ...current, [question.id]: option }))}
              />
            ) : null)}
          </div>
        </div>
      ))}
      <Sources />
    </section>
  );
}

export function MindMap() {
  // 收合狀態只留在記憶體；鍵為文件 id，或「文件 id/分支名稱」。
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(new Set());

  function toggle(key: string) {
    setCollapsed((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }

  function collapseAll() {
    setCollapsed(new Set(mapTrees.flatMap((tree) => tree.branches.map((branch) => `${tree.document}/${branch.label}`))));
  }

  return (
    <section className="tool-page" aria-labelledby="map-title">
      <div className="tool-intro">
        <p className="section-kicker">MIND MAP</p>
        <h1 id="map-title" tabIndex={-1}>心智圖</h1>
        <p>四份文件的重點結構，適合做完病例與考題後複習。點文件或分支名稱可以收合。</p>
      </div>
      <div className="map-actions">
        <button type="button" className="text-button" onClick={collapseAll}>全部收合</button>
        <button type="button" className="text-button" onClick={() => setCollapsed(new Set())}>全部展開</button>
      </div>
      <div className="map-grid">
        {mapTrees.map((tree) => {
          const document = documentOf(tree.document);
          const treeOpen = !collapsed.has(tree.document);
          return (
            <article className="map-card" key={tree.document} style={{ '--accent': document.accent } as React.CSSProperties}>
              <h2>
                <button type="button" className="map-root" aria-expanded={treeOpen} onClick={() => toggle(tree.document)}>{document.title}</button>
              </h2>
              {treeOpen ? (
                <ul className="map-branches">
                  {tree.branches.map((branch) => {
                    const key = `${tree.document}/${branch.label}`;
                    const branchOpen = !collapsed.has(key);
                    return (
                      <li key={branch.label}>
                        <button type="button" className="map-branch" aria-expanded={branchOpen} onClick={() => toggle(key)}>{branch.label}</button>
                        {branchOpen ? <ul className="map-leaves">{branch.leaves.map((leaf) => <li key={leaf}>{leaf}</li>)}</ul> : null}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </article>
          );
        })}
      </div>
      <Sources />
    </section>
  );
}
