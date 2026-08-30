import { documents } from '../data/documents';
import type { CareSetting, DocumentId, SafetySignals } from '../types';
import { evaluateSafety, type SafetyResult } from './safetyGate';

export const careSettingLabels: Record<CareSetting, string> = {
  outpatient: '門診',
  inpatient: '住院',
  emergency: '急診／急症評估',
  rehab: '復健與轉銜',
  education: '教學與團隊討論',
};

export const interestOptions = Object.freeze([
  { id: 'overview', label: '文件架構與範圍' },
  { id: 'diagnostic-context', label: '診斷情境與所需證據' },
  { id: 'team', label: '跨專業合作與轉介' },
  { id: 'follow-up', label: '追蹤、轉銜與服務流程' },
  { id: 'data-quality', label: '資料品質、未知值與時間脈絡' },
] as const);

export type InterestId = typeof interestOptions[number]['id'];

export interface OrganizerInput {
  documentId: DocumentId | null;
  careSetting: CareSetting | null;
  interests: readonly InterestId[];
  signals: SafetySignals;
}

export interface ReadingChecklist {
  complete: boolean;
  heading: string;
  items: string[];
  officialUrl: string;
  safety: SafetyResult;
}

const allGuidelinesUrl = 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/';

export function buildReadingChecklist(input: OrganizerInput): ReadingChecklist {
  const document = documents.find((item) => item.id === input.documentId);
  const safety = evaluateSafety(input.signals);
  const complete = Boolean(document && input.careSetting && input.interests.length > 0);
  const items: string[] = [];

  if (document) {
    items.push(`主要文件：${document.title}；先確認官方頁面的版本與出版日期。`);
  } else {
    items.push('尚未選擇主要文件；請保留此項為未知。');
  }

  if (input.careSetting) {
    items.push(`照護情境：${careSettingLabels[input.careSetting]}；整理此場景尚缺的臨床背景與時間點。`);
  } else {
    items.push('尚未選擇照護情境；請勿推定為一般門診。');
  }

  if (input.interests.length > 0) {
    for (const interestId of input.interests) {
      const option = interestOptions.find((item) => item.id === interestId);
      if (option) items.push(`查閱面向：${option.label}。`);
    }
  } else {
    items.push('尚未選擇查閱面向；請先補充要回答的問題。');
  }

  items.push('正式定義、完整內容與臨床應用請直接開啟 ESC 官方文件，並由合格醫療專業人員判讀。');

  return {
    complete,
    heading: '查閱問題清單',
    items,
    officialUrl: document?.officialUrl ?? allGuidelinesUrl,
    safety,
  };
}
