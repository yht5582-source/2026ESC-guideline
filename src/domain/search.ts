import { topics } from '../data/documents';
import type { DocumentId, TopicCard } from '../types';

export type DocumentFilter = DocumentId | 'all';

function normalize(value: string): string {
  return value.normalize('NFKC').trim().toLocaleLowerCase('zh-Hant');
}

export function searchTopics(query: string, documentFilter: DocumentFilter): TopicCard[] {
  const needle = normalize(query);
  return topics.filter((topic) => {
    if (documentFilter !== 'all' && topic.documentId !== documentFilter) return false;
    if (!needle) return true;
    const searchable = normalize([
      topic.title,
      topic.description,
      ...topic.keywords,
      ...topic.readingQuestions,
    ].join(' '));
    return searchable.includes(needle);
  });
}
