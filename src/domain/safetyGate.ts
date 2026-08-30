import type { SafetySignals } from '../types';

export type SafetyStatus = 'urgent' | 'unknown' | 'routine-information';

export interface SafetyResult {
  status: SafetyStatus;
  title: string;
  message: string;
  reasons: string[];
}

export const signalLabels: Record<keyof SafetySignals, string> = {
  ongoingChestDiscomfort: '目前仍有胸部不適',
  severeBreathlessness: '明顯或快速惡化的呼吸困難',
  faintingOrCollapse: '昏厥或倒下',
  newFocalNeurologicDeficit: '新出現的局部神經學異常',
  rapidDeterioration: '臨床狀態快速惡化',
};

export const emptySafetySignals: SafetySignals = {
  ongoingChestDiscomfort: null,
  severeBreathlessness: null,
  faintingOrCollapse: null,
  newFocalNeurologicDeficit: null,
  rapidDeterioration: null,
};

export function evaluateSafety(signals: SafetySignals): SafetyResult {
  const entries = Object.entries(signals) as Array<[keyof SafetySignals, boolean | null]>;
  const urgentReasons = entries.filter(([, value]) => value === true).map(([key]) => signalLabels[key]);

  if (urgentReasons.length > 0) {
    return {
      status: 'urgent',
      title: '先依院內急症流程評估',
      message: '存在需優先處理的一般警訊。請停止使用本站作為查閱工具並依所在地與院內急症流程評估；此提醒不代表任何診斷。',
      reasons: urgentReasons,
    };
  }

  const unknownReasons = entries.filter(([, value]) => value === null).map(([key]) => signalLabels[key]);
  if (unknownReasons.length > 0) {
    return {
      status: 'unknown',
      title: '安全資訊仍不完整',
      message: '部分警訊尚未確認並維持未知；請先完成臨床評估，本站不會把未知視為陰性。',
      reasons: unknownReasons,
    };
  }

  return {
    status: 'routine-information',
    title: '可繼續資訊導覽',
    message: '目前填答未標示上述一般警訊；這不代表排除急症、診斷或風險，仍須依完整臨床評估判斷。',
    reasons: [],
  };
}
