import { notFound } from "next/navigation";
import Link from "next/link";
import { mockCandidates } from "@/lib/mock-data";
import { CANDIDATE_STATUS_LABELS, JAPANESE_LEVEL_LABELS, RETENTION_RISK_LABELS, type CandidateStatus, type RetentionRisk } from "@/types/candidate";
import { formatDate } from "@/lib/utils";

const STATUS_CONF: Partial<Record<CandidateStatus, { bg: string; color: string; border: string }>> = {
  new_application:        { bg: "#EEF2FF", color: "#4338CA", border: "#C7D2FE" },
  screening:              { bg: "#FFF7ED", color: "#C2410C", border: "#FED7AA" },
  interview_scheduled:    { bg: "#F5F3FF", color: "#6D28D9", border: "#DDD6FE" },
  interview_completed:    { bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" },
  recommended_to_facility:{ bg: "#ECFEFF", color: "#0E7490", border: "#A5F3FC" },
  facility_interview:     { bg: "#F0FDF4", color: "#166534", border: "#BBF7D0" },
  offer:                  { bg: "#F0FDF4", color: "#15803D", border: "#86EFAC" },
  offer_accepted:         { bg: "#DCFCE7", color: "#15803D", border: "#4ADE80" },
  pre_onboarding:         { bg: "#FEFCE8", color: "#854D0E", border: "#FDE047" },
  joined:                 { bg: "#D1FAE5", color: "#065F46", border: "#6EE7B7" },
  retention_support:      { bg: "#FDF4FF", color: "#86198F", border: "#E879F9" },
};

const RISK_CONF: Record<RetentionRisk, { bg: string; color: string; border: string; dot: string }> = {
  low:      { bg: "#F0FDF4", color: "#15803D", border: "#BBF7D0", dot: "#22C55E" },
  medium:   { bg: "#FFFBEB", color: "#B45309", border: "#FDE68A", dot: "#F59E0B" },
  high:     { bg: "#FFF7ED", color: "#C2410C", border: "#FED7AA", dot: "#F97316" },
  critical: { bg: "#FEF2F2", color: "#991B1B", border: "#FECACA", dot: "#EF4444" },
};

const CARD_STYLE = { background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" };
const SECTION_TITLE = { fontSize: "13px", fontWeight: 700, color: "#1A1F36", marginBottom: "14px", letterSpacing: "-0.01em" };
const LABEL_STYLE = { fontSize: "11px", color: "#B0BCDA", letterSpacing: "0.02em" };
const VALUE_STYLE = { fontSize: "13.5px", color: "#1A1F36", fontWeight: 500 };

const PHONE_PATH = "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z";
const MAIL_PATH  = "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z";
const MAP_PATH   = "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z";
const ARROW_L    = "M10 19l-7-7m0 0l7-7m-7 7h18";
const WARN_PATH  = "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z";
const CHECK_PATH = "M5 13l4 4L19 7";
const DOC_PATH   = "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z";
const CLOCK_PATH = "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z";

function InfoRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: "8px", borderBottom: "1px solid #F4F6FB", marginBottom: "8px" }}>
      <span style={LABEL_STYLE}>{label}</span>
      <span style={{ fontSize: "13px", fontWeight: 500, color: accent ? "#4F5BD5" : "#1A1F36", textAlign: "right", maxWidth: "60%" }}>{value}</span>
    </div>
  );
}

export default function CandidateDetailPage({ params }: { params: { id: string } }) {
  const candidate = mockCandidates.find(c => c.id === params.id);
  if (!candidate) notFound();

  const sc = STATUS_CONF[candidate.status] || { bg: "#F4F6FB", color: "#6B7280", border: "#E5E7EB" };
  const rc = RISK_CONF[candidate.retentionRisk];
  const initials = candidate.fullName.slice(0, 1);

  return (
    <div style={{ maxWidth: "1060px" }}>
      {/* Back link */}
      <div style={{ marginBottom: "14px" }}>
        <Link href="/candidates" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#7C8DB5", textDecoration: "none" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={ARROW_L} /></svg>
          候補者一覧
        </Link>
      </div>

      {/* Header card */}
      <div style={{ ...CARD_STYLE, marginBottom: "14px", padding: "22px 26px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{
              width: "60px", height: "60px", borderRadius: "14px", flexShrink: 0,
              background: "linear-gradient(135deg, #4F5BD5, #3A0CA3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontWeight: 800, fontSize: "22px",
            }}>{initials}</div>
            <div>
              <h1 style={{ fontSize: "20px", fontWeight: 800, color: "#1A1F36", letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: "4px" }}>{candidate.fullName}</h1>
              <div style={{ fontSize: "12.5px", color: "#8B97B8" }}>{candidate.romanName}</div>
              <div style={{ fontSize: "12.5px", color: "#8B97B8", marginTop: "2px" }}>
                {candidate.nationality} ・ {candidate.age}歳 ・ {candidate.gender === "female" ? "女性" : candidate.gender === "male" ? "男性" : "その他"}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ display: "inline-flex", alignItems: "center", padding: "5px 14px", borderRadius: "20px", fontSize: "12.5px", fontWeight: 600, background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
              {CANDIDATE_STATUS_LABELS[candidate.status]}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "5px 14px", borderRadius: "20px", fontSize: "12.5px", fontWeight: 600, background: rc.bg, color: rc.color, border: `1px solid ${rc.border}` }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: rc.dot, display: "inline-block" }} />
              リスク: {RETENTION_RISK_LABELS[candidate.retentionRisk]}
            </span>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "14px" }}>
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* Contact */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>連絡先情報</div>
            {[
              { icon: PHONE_PATH, text: candidate.phone },
              { icon: MAIL_PATH,  text: candidate.email },
              { icon: MAP_PATH,   text: candidate.currentAddress },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "9px", marginBottom: "10px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B0BCDA" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}><path d={item.icon} /></svg>
                <span style={{ fontSize: "13px", color: "#4A5568", lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
            {candidate.lineId && (
              <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                <span style={{ fontSize: "10px", fontWeight: 700, color: "#B0BCDA", width: "14px", textAlign: "center", flexShrink: 0 }}>L</span>
                <span style={{ fontSize: "13px", color: "#4A5568" }}>LINE: {candidate.lineId}</span>
              </div>
            )}
          </div>

          {/* Residence */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>在留資格</div>
            <InfoRow label="現在" value={candidate.residenceStatus} />
            {candidate.residenceExpiryDate && <InfoRow label="有効期限" value={formatDate(candidate.residenceExpiryDate)} />}
            {candidate.desiredResidenceStatus && <InfoRow label="希望変更先" value={candidate.desiredResidenceStatus} accent />}
          </div>

          {/* JP level */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>日本語・経験</div>
            <InfoRow label="日本語レベル" value={JAPANESE_LEVEL_LABELS[candidate.japaneseLevel]} accent />
            <InfoRow label="会話力" value={{ basic: "基礎", daily: "日常会話", business: "ビジネス", fluent: "流暢", unknown: "不明" }[candidate.conversationLevel]} />
            <InfoRow label="介護経験" value={`${candidate.careExperienceYears}年`} />
            <InfoRow label="日本での経験" value={`${candidate.japanWorkExperienceYears}年`} />
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* Qualifications */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>資格・認定</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {candidate.qualifications.length > 0 ? candidate.qualifications.map((q, i) => (
                <span key={i} style={{ fontSize: "12.5px", background: "#EEF2FF", color: "#4338CA", border: "1px solid #C7D2FE", padding: "4px 12px", borderRadius: "20px", fontWeight: 500 }}>{q}</span>
              )) : <span style={{ fontSize: "13px", color: "#B0BCDA" }}>資格情報なし</span>}
            </div>
          </div>

          {/* Strengths + Concerns */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div style={CARD_STYLE}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CHECK_PATH} /></svg>
                <span style={SECTION_TITLE as React.CSSProperties}>強み</span>
              </div>
              {candidate.strengths.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: "7px", fontSize: "12.5px", color: "#4A5568", marginBottom: "6px", lineHeight: 1.4 }}>
                  <span style={{ color: "#22C55E", flexShrink: 0, marginTop: "2px" }}>•</span>{s}
                </div>
              ))}
            </div>
            <div style={CARD_STYLE}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={WARN_PATH} /></svg>
                <span style={SECTION_TITLE as React.CSSProperties}>懸念点</span>
              </div>
              {candidate.concerns.length > 0 ? candidate.concerns.map((c, i) => (
                <div key={i} style={{ display: "flex", gap: "7px", fontSize: "12.5px", color: "#4A5568", marginBottom: "6px", lineHeight: 1.4 }}>
                  <span style={{ color: "#F59E0B", flexShrink: 0, marginTop: "2px" }}>•</span>{c}
                </div>
              )) : <span style={{ fontSize: "13px", color: "#B0BCDA" }}>懸念点なし</span>}
            </div>
          </div>

          {/* Risk factors */}
          {candidate.riskFactors.length > 0 && (
            <div style={{ background: "#FEF2F2", borderRadius: "14px", border: "1px solid #FECACA", padding: "18px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={WARN_PATH} /></svg>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#991B1B" }}>リスク要因</span>
              </div>
              {candidate.riskFactors.map((r, i) => (
                <div key={i} style={{ display: "flex", gap: "7px", fontSize: "12.5px", color: "#B91C1C", marginBottom: "5px", lineHeight: 1.4 }}>
                  <span style={{ color: "#EF4444", flexShrink: 0, marginTop: "2px" }}>•</span>{r}
                </div>
              ))}
            </div>
          )}

          {/* Interview notes */}
          <div style={CARD_STYLE}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7C8DB5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={DOC_PATH} /></svg>
              <span style={SECTION_TITLE as React.CSSProperties}>面談メモ</span>
            </div>
            <p style={{ fontSize: "13.5px", color: "#4A5568", lineHeight: 1.7 }}>{candidate.interviewNotes}</p>
          </div>

          {/* Next action */}
          <div style={{ background: "#EEF2FF", borderRadius: "14px", border: "1px solid #C7D2FE", padding: "18px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4F5BD5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CLOCK_PATH} /></svg>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#3730A3" }}>次回アクション</span>
            </div>
            <p style={{ fontSize: "13.5px", color: "#312E81", fontWeight: 500, marginBottom: "6px" }}>{candidate.nextAction}</p>
            {candidate.nextActionDate && <p style={{ fontSize: "12px", color: "#6366F1" }}>期限: {formatDate(candidate.nextActionDate)}</p>}
            <p style={{ fontSize: "12px", color: "#6366F1", marginTop: "3px" }}>担当: {candidate.assignedStaff}</p>
          </div>

          {/* Desired conditions */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>希望条件</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[
                { label: "希望職種", value: candidate.desiredJobTypes.join("・") || "不問" },
                { label: "希望都道府県", value: candidate.desiredPrefectures.join("・") || "不問" },
                { label: "希望給与", value: candidate.desiredSalary ? `${candidate.desiredSalary.toLocaleString()}円` : "不問" },
                { label: "夜勤", value: candidate.canWorkNightShift ? "可" : "不可" },
                { label: "寮希望", value: candidate.needsDormitory ? "あり" : "なし" },
                ...(candidate.availableFrom ? [{ label: "入職可能日", value: formatDate(candidate.availableFrom) }] : []),
              ].map(item => (
                <div key={item.label}>
                  <div style={{ ...LABEL_STYLE, marginBottom: "4px" }}>{item.label}</div>
                  <div style={{ fontSize: "13.5px", fontWeight: 500, color: "#1A1F36" }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
