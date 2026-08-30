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

  it.each(topics.slice(0, 23))('finds $id by its visible title', (topic) => {
    expect(searchTopics(topic.title, 'all').map((item) => item.id)).toContain(topic.id);
  });
});
