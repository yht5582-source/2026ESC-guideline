import { documents, topics } from '../data/documents';
import type { DocumentId, TopicCard } from '../types';

export type DocumentFilter = DocumentId | 'all';

function normalize(value: string): string {
  return value.normalize('NFKC').trim().toLocaleLowerCase('zh-Hant');
}

const searchableText = new Map(topics.map((topic) => {
  const document = documents.find((item) => item.id === topic.documentId);
  return [topic.id, normalize([
    document?.title ?? '',
    document?.englishTitle ?? '',
    topic.title,
    topic.description,
    ...topic.keywords,
    ...topic.readingQuestions,
  ].join(' '))];
}));

export function isDocumentFilter(value: string | null | undefined): value is DocumentFilter {
  return value === 'all' || documents.some((document) => document.id === value);
}

export function searchTopics(query: string, documentFilter: DocumentFilter): TopicCard[] {
  // 以空白分隔的每個詞都必須出現（AND）。
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return topics.filter((topic) => {
    if (documentFilter !== 'all' && topic.documentId !== documentFilter) return false;
    if (terms.length === 0) return true;
    const searchable = searchableText.get(topic.id) ?? '';
    return terms.every((term) => searchable.includes(term));
  });
}
