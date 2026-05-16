export type CandidateStatus =
  | "new_application"
  | "screening"
  | "interview_scheduled"
  | "interview_completed"
  | "recommended_to_facility"
  | "facility_interview"
  | "offer"
  | "offer_accepted"
  | "pre_onboarding"
  | "joined"
  | "retention_support"
  | "closed";

export type JapaneseLevel = "N1" | "N2" | "N3" | "N4" | "N5" | "none" | "unknown";
export type RetentionRisk = "low" | "medium" | "high" | "critical";

export interface Candidate {
  id: string;
  fullName: string;
  kanaName?: string;
  romanName: string;
  gender: "male" | "female" | "other";
  birthDate: string;
  age: number;
  nationality: string;
  currentAddress: string;
  phone: string;
  email: string;
  lineId?: string;
  residenceStatus: string;
  residenceExpiryDate?: string;
  desiredResidenceStatus?: string;
  japaneseLevel: JapaneseLevel;
  conversationLevel: "basic" | "daily" | "business" | "fluent" | "unknown";
  qualifications: string[];
  careExperienceYears: number;
  japanWorkExperienceYears: number;
  currentJob?: string;
  desiredJobTypes: string[];
  desiredPrefectures: string[];
  desiredSalary?: number;
  canWorkNightShift: boolean;
  needsDormitory: boolean;
  commutingMethod: string[];
  availableFrom?: string;
  status: CandidateStatus;
  retentionRisk: RetentionRisk;
  riskFactors: string[];
  strengths: string[];
  concerns: string[];
  interviewNotes: string;
  recommendationText?: string;
  nextAction: string;
  nextActionDate?: string;
  assignedStaff: string;
  createdAt: string;
  updatedAt: string;
}

export const CANDIDATE_STATUS_LABELS: Record<CandidateStatus, string> = {
  new_application: "新規応募",
  screening: "書類確認中",
  interview_scheduled: "面談予定",
  interview_completed: "面談済み",
  recommended_to_facility: "施設紹介中",
  facility_interview: "施設面接中",
  offer: "内定",
  offer_accepted: "内定承諾",
  pre_onboarding: "入職準備中",
  joined: "入職済み",
  retention_support: "定着支援中",
  closed: "終了",
};

export const JAPANESE_LEVEL_LABELS: Record<JapaneseLevel, string> = {
  N1: "N1", N2: "N2", N3: "N3", N4: "N4", N5: "N5",
  none: "なし", unknown: "不明",
};

export const RETENTION_RISK_LABELS: Record<RetentionRisk, string> = {
  low: "低", medium: "中", high: "高", critical: "緊急",
};
