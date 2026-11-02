import { describe, expect, it } from 'vitest';
import { documents } from './documents';
import { cases, mapTrees, quizQuestions } from './teaching';

const ids = documents.map((item) => item.id);
const allText = JSON.stringify({ cases, quizQuestions, mapTrees });

describe('teaching cases', () => {
  it('has six cases', () => expect(cases).toHaveLength(6));
  it('covers all four documents', () => expect(new Set(cases.flatMap((item) => item.documents))).toEqual(new Set(ids)));
  it('gives every step an answer and a source', () => {
    for (const step of cases.flatMap((item) => item.steps)) {
      expect(step.answer.length).toBeGreaterThan(0);
      expect(step.points.length).toBeGreaterThan(0);
      expect(step.source.length).toBeGreaterThan(0);
    }
  });
});

describe('quiz bank', () => {
  it('has twenty questions', () => expect(quizQuestions).toHaveLength(20));
  it('splits basic and advanced evenly', () => {
    expect(quizQuestions.filter((item) => item.level === 'basic')).toHaveLength(10);
    expect(quizQuestions.filter((item) => item.level === 'advanced')).toHaveLength(10);
  });
  it('lists basic questions before advanced ones', () => {
    expect(quizQuestions.slice(0, 10).every((item) => item.level === 'basic')).toBe(true);
  });
  it.each([0, 1, 2, 3])('uses option %i as the answer five times', (option) => {
    expect(quizQuestions.filter((item) => item.answer === option)).toHaveLength(5);
  });
  it('covers all four documents', () => expect(new Set(quizQuestions.map((item) => item.document))).toEqual(new Set(ids)));
  it('uses unique options and a source on every question', () => {
    for (const question of quizQuestions) {
      expect(new Set(question.options).size).toBe(4);
      expect(question.source.length).toBeGreaterThan(0);
    }
  });
  it('does not make the longest option a giveaway', () => {
    const longest = quizQuestions.filter((item) => {
      const lengths = item.options.map((option) => option.length);
      return lengths[item.answer] === Math.max(...lengths);
    });
    expect(longest.length).toBeLessThanOrEqual(6);
  });
});

describe('mind map', () => {
  it('has one tree per document', () => expect(mapTrees.map((tree) => tree.document).sort()).toEqual([...ids].sort()));
  it('has branches with leaves', () => {
    for (const branch of mapTrees.flatMap((tree) => tree.branches)) expect(branch.leaves.length).toBeGreaterThan(0);
  });
});

describe('teaching scope', () => {
  it('contains no drug doses', () => expect(allText).not.toMatch(/\d\s*(mg|µg|mcg)(?!\s*\/)/));
  it('contains no patient identifiers fields', () => expect(allText).not.toMatch(/病歷號|身分證/));
});
