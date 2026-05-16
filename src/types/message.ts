export type MessageRecipientType = "candidate" | "facility";
export type MessagePurpose =
  | "interview_invite"
  | "job_introduction"
  | "document_request"
  | "interview_schedule"
  | "offer_notification"
  | "pre_onboarding"
  | "post_onboarding_followup"
  | "concern_check"
  | "candidate_recommendation"
  | "interview_request"
  | "offer_confirmation"
  | "onboarding_prep"
  | "retention_report"
  | "emergency_consultation";

export type MessageTone = "formal" | "friendly" | "urgent";
export type OutputLanguage = "japanese" | "vietnamese" | "simple_japanese" | "japanese_and_vietnamese";

export interface MessageTemplate {
  id: string;
  recipientType: MessageRecipientType;
  purpose: MessagePurpose;
  label: string;
  templateJa: string;
  templateVi?: string;
}
