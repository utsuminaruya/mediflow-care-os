import type { JapaneseLevel } from "./candidate";

export type FacilityType =
  | "special_nursing_home"
  | "geriatric_health_services_facility"
  | "group_home"
  | "paid_nursing_home"
  | "service_housing"
  | "day_service"
  | "home_visit_care"
  | "hospital"
  | "other";

export type HiringIntent = "high" | "medium" | "low" | "paused";

export interface Facility {
  id: string;
  corporationName: string;
  facilityName: string;
  facilityType: FacilityType;
  address: string;
  prefecture: string;
  phone: string;
  fax?: string;
  email?: string;
  contactPerson: string;
  contactRole?: string;
  foreignStaffCount: number;
  acceptedNationalities: string[];
  hasForeignHiringExperience: boolean;
  openPositions: string[];
  employmentTypes: string[];
  requiredJapaneseLevel: JapaneseLevel;
  acceptableResidenceStatuses: string[];
  requiredQualifications: string[];
  baseSalaryMin?: number;
  baseSalaryMax?: number;
  estimatedAnnualIncomeMin?: number;
  estimatedAnnualIncomeMax?: number;
  nightShiftAvailable: boolean;
  nightShiftAllowance?: number;
  bonusInfo?: string;
  hasDormitory: boolean;
  commutingSupport: boolean;
  mealSupport: boolean;
  educationSystem: string;
  interpreterSupport: boolean;
  lifeSupport: boolean;
  hiringIntent: HiringIntent;
  currentIntroductionsCount: number;
  notes: string;
  lastContactDate?: string;
  nextContactDate?: string;
  createdAt: string;
  updatedAt: string;
}

export const FACILITY_TYPE_LABELS: Record<FacilityType, string> = {
  special_nursing_home: "特別養護老人ホーム",
  geriatric_health_services_facility: "介護老人保健施設",
  group_home: "グループホーム",
  paid_nursing_home: "有料老人ホーム",
  service_housing: "サービス付き高齢者向け住宅",
  day_service: "デイサービス",
  home_visit_care: "訪問介護",
  hospital: "病院",
  other: "その他",
};

export const HIRING_INTENT_LABELS: Record<HiringIntent, string> = {
  high: "高い", medium: "普通", low: "低い", paused: "一時停止",
};
