import { notFound } from "next/navigation";
import Link from "next/link";
import { mockFacilities } from "@/lib/mock-data";
import { FACILITY_TYPE_LABELS, HIRING_INTENT_LABELS, type HiringIntent } from "@/types/facility";
import { formatDate, formatSalary } from "@/lib/utils";

const INTENT_CONF: Record<HiringIntent, { bg: string; color: string; border: string }> = {
  high:   { bg: "#F0FDF4", color: "#15803D", border: "#BBF7D0" },
  medium: { bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" },
  low:    { bg: "#F9FAFB", color: "#6B7280", border: "#E5E7EB" },
  paused: { bg: "#F3F4F6", color: "#6B7280", border: "#D1D5DB" },
};

const CARD_STYLE = { background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" };
const SECTION_TITLE = { fontSize: "13px", fontWeight: 700, color: "#1A1F36", marginBottom: "14px" };
const LABEL_STYLE = { fontSize: "11px", color: "#B0BCDA" };

const ARROW_L   = "M10 19l-7-7m0 0l7-7m-7 7h18";
const MAP_PATH  = "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z";
const PHONE_PATH= "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z";
const MAIL_PATH = "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z";
const BLDG_PATH = "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4";
const CHECK_PATH= "M5 13l4 4L19 7";
const CROSS_PATH= "M6 18L18 6M6 6l12 12";

function InfoRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: "8px", borderBottom: "1px solid #F4F6FB", marginBottom: "8px" }}>
      <span style={LABEL_STYLE}>{label}</span>
      <span style={{ fontSize: "13px", fontWeight: 500, color: accent ? "#4F5BD5" : "#1A1F36", textAlign: "right", maxWidth: "60%" }}>{value}</span>
    </div>
  );
}

export default function FacilityDetailPage({ params }: { params: { id: string } }) {
  const facility = mockFacilities.find(f => f.id === params.id);
  if (!facility) notFound();

  const ic = INTENT_CONF[facility.hiringIntent];

  return (
    <div style={{ maxWidth: "1060px" }}>
      {/* Back link */}
      <div style={{ marginBottom: "14px" }}>
        <Link href="/facilities" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#7C8DB5", textDecoration: "none" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={ARROW_L} /></svg>
          施設一覧
        </Link>
      </div>

      {/* Header card */}
      <div style={{ ...CARD_STYLE, marginBottom: "14px", padding: "22px 26px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "linear-gradient(135deg, #0EA5E9, #0369A1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={BLDG_PATH} /></svg>
            </div>
            <div>
              <h1 style={{ fontSize: "20px", fontWeight: 800, color: "#1A1F36", letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: "4px" }}>{facility.facilityName}</h1>
              <div style={{ fontSize: "12.5px", color: "#8B97B8" }}>{facility.corporationName}</div>
              <div style={{ fontSize: "12.5px", color: "#8B97B8", marginTop: "2px" }}>{FACILITY_TYPE_LABELS[facility.facilityType]}</div>
            </div>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", padding: "5px 14px", borderRadius: "20px", fontSize: "12.5px", fontWeight: 600, background: ic.bg, color: ic.color, border: `1px solid ${ic.border}` }}>
            採用意欲: {HIRING_INTENT_LABELS[facility.hiringIntent]}
          </span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "14px" }}>
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* Contact */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>連絡先</div>
            {[
              { icon: MAP_PATH,   text: facility.address },
              { icon: PHONE_PATH, text: facility.phone },
              ...(facility.email ? [{ icon: MAIL_PATH, text: facility.email }] : []),
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "9px", marginBottom: "10px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B0BCDA" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}><path d={item.icon} /></svg>
                <span style={{ fontSize: "13px", color: "#4A5568", lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
            <div style={{ paddingTop: "10px", borderTop: "1px solid #F4F6FB" }}>
              <div style={{ ...LABEL_STYLE, marginBottom: "4px" }}>担当者</div>
              <div style={{ fontSize: "13.5px", fontWeight: 600, color: "#1A1F36" }}>{facility.contactPerson}</div>
              {facility.contactRole && <div style={{ fontSize: "12px", color: "#8B97B8", marginTop: "2px" }}>{facility.contactRole}</div>}
            </div>
          </div>

          {/* Hiring */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>採用情報</div>
            <div style={{ marginBottom: "10px" }}>
              <div style={{ ...LABEL_STYLE, marginBottom: "5px" }}>募集職種</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {facility.openPositions.map((p, i) => (
                  <span key={i} style={{ fontSize: "12px", background: "#EEF2FF", color: "#4338CA", border: "1px solid #C7D2FE", padding: "2px 10px", borderRadius: "20px" }}>{p}</span>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: "10px" }}>
              <div style={{ ...LABEL_STYLE, marginBottom: "5px" }}>雇用形態</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {facility.employmentTypes.map((e, i) => (
                  <span key={i} style={{ fontSize: "12px", background: "#F4F6FB", color: "#6B7A99", padding: "2px 10px", borderRadius: "20px" }}>{e}</span>
                ))}
              </div>
            </div>
            <InfoRow label="必要日本語" value={facility.requiredJapaneseLevel} accent />
            <InfoRow label="外国人スタッフ数" value={`${facility.foreignStaffCount}名`} />
            <InfoRow label="外国人採用実績" value={facility.hasForeignHiringExperience ? "あり" : "なし"} />
            <InfoRow label="現在の紹介数" value={`${facility.currentIntroductionsCount}件`} />
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* Salary */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>給与・待遇</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[
                { label: "基本給", value: facility.baseSalaryMin && facility.baseSalaryMax ? `${facility.baseSalaryMin.toLocaleString()}円 〜 ${facility.baseSalaryMax.toLocaleString()}円` : "要相談" },
                ...(facility.estimatedAnnualIncomeMin ? [{ label: "想定年収", value: `${formatSalary(facility.estimatedAnnualIncomeMin)} 〜 ${facility.estimatedAnnualIncomeMax ? formatSalary(facility.estimatedAnnualIncomeMax) : ""}` }] : []),
                ...(facility.nightShiftAvailable && facility.nightShiftAllowance ? [{ label: "夜勤手当", value: `${facility.nightShiftAllowance.toLocaleString()}円/回` }] : []),
                ...(facility.bonusInfo ? [{ label: "賞与", value: facility.bonusInfo }] : []),
              ].map(item => (
                <div key={item.label}>
                  <div style={{ ...LABEL_STYLE, marginBottom: "4px" }}>{item.label}</div>
                  <div style={{ fontSize: "13.5px", fontWeight: 500, color: "#1A1F36" }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Support */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>サポート体制</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "14px" }}>
              {[
                { label: "寮・社宅",     value: facility.hasDormitory },
                { label: "通勤支援",     value: facility.commutingSupport },
                { label: "食事支援",     value: facility.mealSupport },
                { label: "夜勤あり",     value: facility.nightShiftAvailable },
                { label: "通訳サポート", value: facility.interpreterSupport },
                { label: "生活支援",     value: facility.lifeSupport },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={item.value ? "#22C55E" : "#D1D8E8"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.value ? CHECK_PATH : CROSS_PATH} />
                  </svg>
                  <span style={{ fontSize: "13px", color: item.value ? "#1A1F36" : "#B0BCDA" }}>{item.label}</span>
                </div>
              ))}
            </div>
            <div style={{ paddingTop: "12px", borderTop: "1px solid #F4F6FB" }}>
              <div style={{ ...LABEL_STYLE, marginBottom: "5px" }}>教育・研修制度</div>
              <p style={{ fontSize: "13.5px", color: "#4A5568", lineHeight: 1.6 }}>{facility.educationSystem}</p>
            </div>
          </div>

          {/* Acceptance */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>受け入れ条件</div>
            <div style={{ marginBottom: "12px" }}>
              <div style={{ ...LABEL_STYLE, marginBottom: "6px" }}>受け入れ可能国籍</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {facility.acceptedNationalities.map((n, i) => (
                  <span key={i} style={{ fontSize: "12.5px", background: "#F0FDF4", color: "#15803D", border: "1px solid #BBF7D0", padding: "3px 12px", borderRadius: "20px" }}>{n}</span>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: "12px" }}>
              <div style={{ ...LABEL_STYLE, marginBottom: "6px" }}>受け入れ可能在留資格</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {facility.acceptableResidenceStatuses.map((s, i) => (
                  <span key={i} style={{ fontSize: "12.5px", background: "#EEF2FF", color: "#4338CA", border: "1px solid #C7D2FE", padding: "3px 12px", borderRadius: "20px" }}>{s}</span>
                ))}
              </div>
            </div>
            {facility.requiredQualifications.length > 0 && (
              <div>
                <div style={{ ...LABEL_STYLE, marginBottom: "6px" }}>必要資格</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {facility.requiredQualifications.map((q, i) => (
                    <span key={i} style={{ fontSize: "12.5px", background: "#F4F6FB", color: "#6B7A99", padding: "3px 12px", borderRadius: "20px" }}>{q}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact history */}
          <div style={CARD_STYLE}>
            <div style={SECTION_TITLE}>連絡履歴</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: facility.notes ? "14px" : 0 }}>
              {facility.lastContactDate && (
                <div>
                  <div style={{ ...LABEL_STYLE, marginBottom: "4px" }}>前回連絡日</div>
                  <div style={{ fontSize: "13.5px", fontWeight: 500, color: "#1A1F36" }}>{formatDate(facility.lastContactDate)}</div>
                </div>
              )}
              {facility.nextContactDate && (
                <div>
                  <div style={{ ...LABEL_STYLE, marginBottom: "4px" }}>次回連絡予定</div>
                  <div style={{ fontSize: "13.5px", fontWeight: 500, color: "#4F5BD5" }}>{formatDate(facility.nextContactDate)}</div>
                </div>
              )}
            </div>
            {facility.notes && (
              <div style={{ paddingTop: "12px", borderTop: "1px solid #F4F6FB" }}>
                <div style={{ ...LABEL_STYLE, marginBottom: "5px" }}>備考</div>
                <p style={{ fontSize: "13.5px", color: "#4A5568", lineHeight: 1.6 }}>{facility.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
