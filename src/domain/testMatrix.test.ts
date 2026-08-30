import { describe, expect, it } from 'vitest';
import { emptySafetySignals, evaluateSafety } from './safetyGate';
import type { SafetySignals, TernarySignal } from '../types';

const keys = Object.keys(emptySafetySignals) as Array<keyof SafetySignals>;
const values: TernarySignal[] = [true, false, null];

const matrix = Array.from({ length: 3 ** keys.length }, (_, caseIndex) => {
  let cursor = caseIndex;
  const signals = {} as SafetySignals;
  for (const key of keys) {
    signals[key] = values[cursor % values.length];
    cursor = Math.floor(cursor / values.length);
  }
  return { caseIndex, signals };
}).slice(0, 169);

describe('deterministic Safety Gate boundary matrix', () => {
  it.each(matrix)('case $caseIndex preserves urgent > unknown > informational precedence', ({ signals }) => {
    const result = evaluateSafety(signals);
    const signalValues = Object.values(signals);
    const expectedStatus = signalValues.includes(true)
      ? 'urgent'
      : signalValues.includes(null)
        ? 'unknown'
        : 'routine-information';
    const expectedReasonCount = expectedStatus === 'urgent'
      ? signalValues.filter((value) => value === true).length
      : expectedStatus === 'unknown'
        ? signalValues.filter((value) => value === null).length
        : 0;

    expect(result.status).toBe(expectedStatus);
    expect(result.reasons).toHaveLength(expectedReasonCount);
    expect(result.message).not.toMatch(/\bmg\b|劑量|處方|Class\s+[I1]|Level\s+[ABC]/i);
  });
});
