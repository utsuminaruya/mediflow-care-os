import type { RetentionRisk } from "./candidate";

export type FollowUpTiming =
  | "before_joining"
  | "day_1"
  | "week_1"
  | "month_1"
  | "month_3"
  | "month_6"
  | "month_12"
  | "custom";

export interface RetentionCheck {
  id: string;
  candidateId: string;
  candidateName: string;
  facilityId: string;
  facilityName: string;
  joinedDate: string;
  daysWorked: number;
  timing: FollowUpTiming;
  scheduledDate: string;
  completedDate?: string;
  risk: RetentionRisk;
  riskFactors: string[];
  workerCondition: string;
  facilityFeedback: string;
  supportAction: string;
  nextAction: string;
  assignedStaff: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export const FOLLOW_UP_TIMING_LABELS: Record<FollowUpTiming, string> = {
  before_joining: "入職前",
  day_1: "入職1日後",
  week_1: "入職1週間後",
  month_1: "入職1か月後",
  month_3: "入職3か月後",
  month_6: "入職6か月後",
  month_12: "入職12か月後",
  custom: "カスタム",
};
