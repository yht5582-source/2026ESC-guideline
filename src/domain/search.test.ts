import { describe, expect, it } from 'vitest';
import { documents, topics } from '../data/documents';
import { searchTopics } from './search';

describe('topic search', () => {
  it('exposes 24 original topic cards', () => expect(topics).toHaveLength(24));
  it('returns all topics for an empty query and no module', () => expect(searchTopics('', 'all')).toHaveLength(24));
  it('matches Chinese keywords', () => expect(searchTopics('尿液', 'all').every((topic) => topic.documentId === 'cvd-ckd')).toBe(true));

  it.each(documents)('filters $title topics', (document) => {
    expect(searchTopics('', document.id).every((topic) => topic.documentId === document.id)).toBe(true);
  });

  it.each(topics)('finds $id by its visible title', (topic) => {
    expect(searchTopics(topic.title, 'all').map((item) => item.id)).toContain(topic.id);
  });

  it('matches the document title', () => expect(searchTopics('心衰竭', 'all').filter((topic) => topic.documentId === 'heart-failure')).toHaveLength(6));
  it('matches the English document title', () => expect(searchTopics('cardiac rehabilitation', 'all')).toHaveLength(6));
  it('requires every space-separated term', () => expect(searchTopics('心衰竭 discharge', 'all').map((topic) => topic.title)).toEqual(['住院與轉銜']));
  it('ignores repeated whitespace', () => expect(searchTopics('  心衰竭   discharge ', 'all')).toHaveLength(1));
  it('respects the document filter while searching', () => expect(searchTopics('轉介', 'cvd-ckd').every((topic) => topic.documentId === 'cvd-ckd')).toBe(true));
});
