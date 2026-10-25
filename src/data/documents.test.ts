import { describe, expect, it } from 'vitest';
import { allGuidelinesUrl, documents, scopeStatements } from './documents';

describe('2026 ESC public document metadata', () => {
  it('contains exactly four documents', () => expect(documents).toHaveLength(4));
  it('uses unique ids', () => expect(new Set(documents.map((item) => item.id)).size).toBe(4));
  it('uses Traditional-Chinese titles', () => expect(documents.every((item) => /[\u4e00-\u9fff]/.test(item.title))).toBe(true));
  it('keeps English official names for link context', () => expect(documents.every((item) => item.englishTitle.startsWith('2026') || item.englishTitle.startsWith('Fifth'))).toBe(true));
  it('records the public release date', () => expect(documents.every((item) => item.published === '2026-08-28')).toBe(true));
  it('uses secure official links', () => expect(documents.every((item) => item.officialUrl.startsWith('https://'))).toBe(true));
  it('links only to the public ESC site', () => expect(documents.every((item) => new URL(item.officialUrl).hostname === 'www.escardio.org')).toBe(true));
  it('links to ESC guideline pages', () => expect(documents.every((item) => item.officialUrl.startsWith(allGuidelinesUrl) && item.officialUrl !== allGuidelinesUrl)).toBe(true));
  it('uses a unique official page per document', () => expect(new Set(documents.map((item) => item.officialUrl)).size).toBe(4));
  it('does not present recommendation classes', () => expect(documents.every((item) => !/Class\s+[I1]|Level\s+[ABC]/i.test(item.summary))).toBe(true));
  it('does not contain dosing language', () => expect(documents.every((item) => !/\bmg\b|劑量|滴定/i.test(item.summary))).toBe(true));
  it('offers multiple reading focuses', () => expect(documents.every((item) => item.focuses.length >= 4)).toBe(true));
  it('uses valid accent colors', () => expect(documents.every((item) => /^#[0-9a-f]{6}$/i.test(item.accent))).toBe(true));
  it('keeps summaries concise', () => expect(documents.every((item) => item.summary.length >= 35 && item.summary.length <= 150)).toBe(true));
  it('includes heart failure', () => expect(documents.some((item) => item.id === 'heart-failure')).toBe(true));
  it('includes cardio-renal care', () => expect(documents.some((item) => item.id === 'cvd-ckd')).toBe(true));
  it('states the non-prescriptive boundary', () => expect(scopeStatements.nonPrescriptive).toMatch(/不提供.*診斷.*治療/));
  it('states non-affiliation', () => expect(scopeStatements.nonAffiliation).toMatch(/非.*ESC/));
});
