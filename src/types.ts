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

export type TernarySignal = true | false | null;

export interface SafetySignals {
  ongoingChestDiscomfort: TernarySignal;
  severeBreathlessness: TernarySignal;
  faintingOrCollapse: TernarySignal;
  newFocalNeurologicDeficit: TernarySignal;
  rapidDeterioration: TernarySignal;
}

export type CareSetting = 'outpatient' | 'inpatient' | 'emergency' | 'rehab' | 'education';
