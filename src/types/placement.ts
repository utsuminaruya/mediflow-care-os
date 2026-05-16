export type PlacementStatus =
  | "candidate_selected"
  | "facility_proposed"
  | "recommendation_sent"
  | "interview_scheduling"
  | "interview_scheduled"
  | "interview_completed"
  | "offer"
  | "offer_accepted"
  | "pre_onboarding"
  | "joined"
  | "rejected"
  | "declined";

export interface Placement {
  id: string;
  candidateId: string;
  candidateName: string;
  facilityId: string;
  facilityName: string;
  status: PlacementStatus;
  recommendedAt?: string;
  interviewDate?: string;
  offerDate?: string;
  joinedDate?: string;
  assignedStaff: string;
  nextAction: string;
  nextActionDate?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export const PLACEMENT_STATUS_LABELS: Record<PlacementStatus, string> = {
  candidate_selected: "候補者選定",
  facility_proposed: "施設提案",
  recommendation_sent: "推薦文送付",
  interview_scheduling: "面接調整",
  interview_scheduled: "面接予定",
  interview_completed: "面接済み",
  offer: "内定",
  offer_accepted: "内定承諾",
  pre_onboarding: "入職準備",
  joined: "入職済み",
  rejected: "不採用",
  declined: "辞退",
};
