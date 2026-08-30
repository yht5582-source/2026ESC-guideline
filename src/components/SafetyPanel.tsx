import type { SafetyResult } from '../domain/safetyGate';

export default function SafetyPanel({ result }: { result: SafetyResult }) {
  return (
    <section className={`safety-panel safety-${result.status}`} aria-live="polite">
      <div className="safety-status">SAFETY GATE · {result.status.toUpperCase()}</div>
      <h2>{result.title}</h2>
      <p>{result.message}</p>
      {result.reasons.length > 0 ? (
        <ul>{result.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
      ) : null}
    </section>
  );
}
