export type DocumentId = 'heart-failure' | 'cardiac-rehab' | 'cvd-ckd' | 'mi-definition';

export interface EscDocument {
  id: DocumentId;
  title: string;
  englishTitle: string;
  published: '2026-08-28';
  summary: string;
  focuses: readonly string[];
  officialUrl: string;
  accent: `#${string}`;
}

export interface TopicCard {
  id: string;
  documentId: DocumentId;
  title: string;
  description: string;
  keywords: readonly string[];
  readingQuestions: readonly string[];
}

export interface CaseStep {
  question: string;
  answer: string;
  points: readonly string[];
  source: string;
}

export interface TeachingCase {
  id: string;
  title: string;
  documents: readonly DocumentId[];
  vignette: string;
  facts: readonly string[];
  steps: readonly CaseStep[];
  takeaway: string;
}

export interface QuizQuestion {
  id: string;
  level: 'basic' | 'advanced';
  document: DocumentId;
  stem: string;
  options: readonly [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
  source: string;
}

export interface MapTree {
  document: DocumentId;
  branches: ReadonlyArray<{ label: string; leaves: readonly string[] }>;
}

export type TernarySignal = true | false | null;

export interface SafetySignals {
  ongoingChestDiscomfort: TernarySignal;
  severeBreathlessness: TernarySignal;
  faintingOrCollapse: TernarySignal;
  newFocalNeurologicDeficit: TernarySignal;
  rapidDeterioration: TernarySignal;
}

export type CareSetting = 'outpatient' | 'inpatient' | 'emergency' | 'rehab' | 'education';
