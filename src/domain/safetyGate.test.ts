import { describe, expect, it } from 'vitest';
import { emptySafetySignals, evaluateSafety, signalLabels } from './safetyGate';
import type { SafetySignals } from '../types';

const keys = Object.keys(emptySafetySignals) as Array<keyof SafetySignals>;
const allFalse: SafetySignals = Object.fromEntries(keys.map((key) => [key, false])) as unknown as SafetySignals;

describe('Safety Gate', () => {
  it.each(keys)('treats %s=true as urgent', (key) => {
    expect(evaluateSafety({ ...allFalse, [key]: true }).status).toBe('urgent');
  });

  it.each(keys)('keeps %s=null as unknown', (key) => {
    expect(evaluateSafety({ ...allFalse, [key]: null }).status).toBe('unknown');
  });

  it.each(keys)('accepts explicit %s=false without inferring a warning', (key) => {
    expect(evaluateSafety({ ...allFalse, [key]: false }).status).toBe('routine-information');
  });

  const pairs = keys.flatMap((first, firstIndex) => keys.slice(firstIndex + 1).map((second) => [first, second] as const));
  it.each(pairs)('preserves urgency when %s and %s are both true', (first, second) => {
    expect(evaluateSafety({ ...allFalse, [first]: true, [second]: true }).status).toBe('urgent');
  });

  it('places the urgent pathway before information navigation', () => {
    expect(evaluateSafety({ ...allFalse, ongoingChestDiscomfort: true }).title).toMatch(/先.*急症流程/);
  });

  it('does not make a diagnosis', () => {
    expect(evaluateSafety({ ...allFalse, severeBreathlessness: true }).message).toMatch(/不代表.*診斷/);
  });

  it('asks users to complete unknown information', () => {
    expect(evaluateSafety({ ...allFalse, faintingOrCollapse: null }).message).toMatch(/未知|未確認/);
  });

  it('returns human-readable reasons', () => {
    const result = evaluateSafety({ ...allFalse, rapidDeterioration: true });
    expect(result.reasons).toContain(signalLabels.rapidDeterioration);
  });

  it('keeps the routine result informational', () => {
    expect(evaluateSafety(allFalse).title).toMatch(/資訊導覽/);
  });
});
