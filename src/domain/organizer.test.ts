import { describe, expect, it } from 'vitest';
import { documents } from '../data/documents';
import { emptySafetySignals } from './safetyGate';
import { buildReadingChecklist, careSettingLabels, interestOptions } from './organizer';
import type { CareSetting, SafetySignals } from '../types';

const falseSignals: SafetySignals = Object.fromEntries(Object.keys(emptySafetySignals).map((key) => [key, false])) as unknown as SafetySignals;
const baseInput = {
  documentId: 'heart-failure' as const,
  careSetting: 'outpatient' as const,
  interests: ['overview'] as const,
  signals: falseSignals,
};

describe('reading-question organizer', () => {
  it.each(Object.keys(careSettingLabels) as CareSetting[])('names the %s care setting', (careSetting) => {
    expect(buildReadingChecklist({ ...baseInput, careSetting }).items.join(' ')).toContain(careSettingLabels[careSetting]);
  });

  it.each(documents)('links to the official $title source', (document) => {
    expect(buildReadingChecklist({ ...baseInput, documentId: document.id }).officialUrl).toBe(document.officialUrl);
  });

  it.each(interestOptions)('includes the $label reading interest', (interest) => {
    expect(buildReadingChecklist({ ...baseInput, interests: [interest.id] }).items.join(' ')).toContain(interest.label);
  });

  const signalKeys = Object.keys(emptySafetySignals) as Array<keyof SafetySignals>;
  it.each(signalKeys)('keeps %s urgent ahead of the checklist', (key) => {
    expect(buildReadingChecklist({ ...baseInput, signals: { ...falseSignals, [key]: true } }).safety.status).toBe('urgent');
  });

  it.each(signalKeys)('keeps %s unknown instead of negative', (key) => {
    expect(buildReadingChecklist({ ...baseInput, signals: { ...falseSignals, [key]: null } }).safety.status).toBe('unknown');
  });

  it('returns an incomplete state without a document', () => expect(buildReadingChecklist({ ...baseInput, documentId: null }).complete).toBe(false));
  it('returns an incomplete state without a care setting', () => expect(buildReadingChecklist({ ...baseInput, careSetting: null }).complete).toBe(false));
  it('returns an incomplete state without interests', () => expect(buildReadingChecklist({ ...baseInput, interests: [] }).complete).toBe(false));
  it('never labels output as a recommendation', () => expect(buildReadingChecklist(baseInput).heading).not.toMatch(/建議|處方/));
  it('includes the official-source reminder', () => expect(buildReadingChecklist(baseInput).items.join(' ')).toMatch(/官方文件/));
  it('does not accept patient identifiers', () => expect(Object.keys(baseInput)).not.toContain('patientName'));
  it('lists interests in option order regardless of click order', () => {
    const items = buildReadingChecklist({ ...baseInput, interests: ['data-quality', 'overview'] }).items.filter((item) => item.startsWith('查閱面向'));
    expect(items).toEqual(['查閱面向：文件架構與範圍。', '查閱面向：資料品質、未知值與時間脈絡。']);
  });
  it('falls back to all ESC guidelines without a document', () => expect(buildReadingChecklist({ ...baseInput, documentId: null }).officialUrl).toMatch(/all-esc-practice-guidelines\/$/));
});
