import type { EscDocument, TopicCard } from '../types';

export const scopeStatements = Object.freeze({
  nonPrescriptive: '本網站不提供個別診斷、風險分數、治療建議或處方。',
  nonAffiliation: '本網站為獨立製作，非 ESC 官方產品，亦未受 ESC 背書。',
  sourceBoundary: '本站只協助整理查閱問題；完整內容與正式用語請回到 ESC 官方文件確認。',
  teaching: '教學用途：病例皆為虛構，內容不含藥物劑量，也不依個別病人資料產生建議。',
  teachingSource: '內容為本站以自己的話改寫的教學摘要，非 ESC 官方內容；Class/Level 與完整條文請以官方文件為準。',
});

export const allGuidelinesUrl = 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/';

export const documents: readonly EscDocument[] = Object.freeze([
  {
    id: 'heart-failure',
    title: '心衰竭',
    englishTitle: '2026 ESC Guidelines for the management of heart failure',
    published: '2026-08-28',
    summary: '從預防、早期辨識到長期照護，整理心衰竭分類、疾病階段與跨專業照護歷程的官方查閱入口。',
    focuses: ['疾病階段', '臨床辨識', '照護歷程', '跨團隊合作', '追蹤與轉銜'],
    officialUrl: 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/heart-failure/',
    accent: '#9f2942',
  },
  {
    id: 'cardiac-rehab',
    title: '心臟復健',
    englishTitle: '2026 ESC Guidelines on Cardiac Rehabilitation',
    published: '2026-08-28',
    summary: '導覽心臟復健的轉介、團隊、核心構面、服務模式與成效評估，協助使用者建立原始文件查閱順序。',
    focuses: ['轉介與評估', '團隊組成', '核心構面', '服務模式', '結果評估'],
    officialUrl: 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/cardiac-rehabilitation/',
    accent: '#b55b35',
  },
  {
    id: 'cvd-ckd',
    title: '心血管疾病與慢性腎臟病',
    englishTitle: '2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease',
    published: '2026-08-28',
    summary: '以心腎共同照護視角整理篩檢、分流、共病、照護協作與服務規劃，並連結官方 STAMP on CKD 簡介。',
    focuses: ['篩檢', '分流', '心腎共病', '跨科協作', '服務規劃'],
    officialUrl: 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/cvd-chronic-kidney-disease/',
    accent: '#32706e',
  },
  {
    id: 'mi-definition',
    title: '第五版心肌梗塞通用定義',
    englishTitle: 'Fifth Universal Definition of Myocardial Infarction (2026)',
    published: '2026-08-28',
    summary: '提供心肌損傷、臨床情境、檢驗與影像證據、事件分類等查閱面向；本站不執行心肌梗塞判定。',
    focuses: ['心肌損傷', '臨床情境', '檢驗證據', '影像證據', '事件分類'],
    officialUrl: 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/universal-definition-myocardial-infarction/',
    accent: '#395a86',
  },
]);

const topicSeed: ReadonlyArray<[EscDocument['id'], string, string, readonly string[]]> = [
  ['heart-failure', '疾病階段與照護位置', '先釐清目前要查的是預防、辨識、住院或長期追蹤階段。', ['stage', '分期', '預防', '追蹤']],
  ['heart-failure', '症狀與功能變化', '整理症狀、功能狀態與近期變化，作為查閱原始文件的問題清單。', ['symptom', '症狀', '功能', 'NYHA']],
  ['heart-failure', '影像與生物標記', '確認需要回查哪些影像、檢驗及其時間脈絡，不在本站解讀數值。', ['echo', '影像', 'biomarker', '檢驗']],
  ['heart-failure', '跨專業照護', '整理心臟、腎臟、護理、藥事、營養及復健團隊的查閱問題。', ['team', '團隊', '心腎', '營養']],
  ['heart-failure', '住院與轉銜', '聚焦住院前後資訊銜接、追蹤安排及未解決問題。', ['admission', '住院', 'discharge', '轉銜']],
  ['heart-failure', '病人參與與自我照護', '整理共同決策、衛教與需向原始文件確認的自我照護主題。', ['shared decision', '衛教', '自我照護']],
  ['cardiac-rehab', '轉介與適用情境', '整理轉介來源、臨床事件與復健團隊需要確認的問題。', ['referral', '轉介', '適用']],
  ['cardiac-rehab', '初始評估構面', '依功能、危險因子、心理社會與參與障礙整理查閱面向。', ['assessment', '評估', '心理', '障礙']],
  ['cardiac-rehab', '運動與身體活動', '列出需由復健專業人員回查及個別評估的運動相關問題。', ['exercise', '運動', 'activity', '活動']],
  ['cardiac-rehab', '危險因子與生活型態', '整理生活型態、營養及危險因子管理的跨團隊查閱問題。', ['risk factor', '危險因子', 'nutrition', '營養']],
  ['cardiac-rehab', '心理社會與重返角色', '聚焦心理健康、家庭支持、工作與社會角色的資訊需求。', ['psychosocial', '心理', 'return to work', '工作']],
  ['cardiac-rehab', '服務模式與成效', '比較中心、居家或混合服務時應回查的組織與結果面向。', ['delivery', '居家', 'hybrid', '成效']],
  ['cvd-ckd', 'Screen：辨識 CKD', '整理是否已有腎功能與尿液相關資料及其取得時間，不在本站判讀。', ['screen', '篩檢', 'kidney', '腎功能']],
  ['cvd-ckd', 'Triage：跨科分流', '整理需要心臟科、腎臟科或其他團隊共同確認的問題。', ['triage', '分流', 'referral', '轉介']],
  ['cvd-ckd', 'Address：共同風險', '建立心腎共同風險與共病的官方文件查閱清單。', ['address', '風險', 'comorbidity', '共病']],
  ['cvd-ckd', 'Modify：CVD 情境', '依冠心病、心衰竭、心律不整、腦中風等情境整理回查主題。', ['modify', '冠心病', '心衰竭', 'stroke']],
  ['cvd-ckd', 'Plan：服務規劃', '聚焦跨科流程、延誤避免、轉銜與服務設計的查閱問題。', ['plan', '服務', '流程', '轉銜']],
  ['cvd-ckd', '資料品質與時間', '確認檢驗、用藥與臨床狀態的時間一致性；缺資料保持未知。', ['data quality', '資料品質', '時間', 'unknown']],
  ['mi-definition', '心肌損傷概念', '整理需回查的檢驗變化與臨床背景，不在本站套用定義。', ['injury', '心肌損傷', 'troponin', '肌鈣蛋白']],
  ['mi-definition', '缺血臨床情境', '整理症狀、心電圖、影像與其他臨床證據的查閱面向。', ['ischemia', '缺血', 'ECG', '心電圖']],
  ['mi-definition', '事件時間軸', '建立採檢、症狀、處置與影像的時間順序，交由臨床團隊判讀。', ['timeline', '時間軸', '採檢']],
  ['mi-definition', '事件分類入口', '提供原始文件事件分類章節入口，不在本站自動分類。', ['type', '類型', 'classification', '分類']],
  ['mi-definition', '程序相關情境', '整理介入或手術前後需要回查的資料類型與時間。', ['procedure', 'PCI', 'CABG', '程序']],
  ['mi-definition', '替代原因與鑑別背景', '提醒使用者保留完整臨床脈絡並回到正式文件與專科判斷。', ['differential', '鑑別', 'context', '情境']],
];

export const topics: readonly TopicCard[] = Object.freeze(topicSeed.map(([documentId, title, description, keywords], index) => ({
  id: `${documentId}-${index + 1}`,
  documentId,
  title,
  description,
  keywords,
  readingQuestions: Object.freeze([
    `目前有哪些資訊可用來查閱「${title}」？`,
    '哪些資料仍未知，且需要標記取得時間？',
    '應開啟哪一份 ESC 官方文件核對正式內容？',
  ]),
})));
