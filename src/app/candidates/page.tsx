"use client";

import { useState, useMemo } from "react";
import { mockCandidates } from "@/lib/mock-data";
import { CANDIDATE_STATUS_LABELS, JAPANESE_LEVEL_LABELS, type CandidateStatus, type RetentionRisk } from "@/types/candidate";

// ─── Badge configs ────────────────────────────────────────────────────────────
const STATUS_CONF: Record<string, { bg: string; color: string; border: string }> = {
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

const RISK_CONF: Record<string, { bg: string; color: string; dot: string }> = {
  low:      { bg: "#F0FDF4", color: "#15803D", dot: "#22C55E" },
  medium:   { bg: "#FFFBEB", color: "#B45309", dot: "#F59E0B" },
  high:     { bg: "#FFF7ED", color: "#C2410C", dot: "#F97316" },
  critical: { bg: "#FEF2F2", color: "#991B1B", dot: "#EF4444" },
};

const RISK_LABEL: Record<string, string> = { low: "低", medium: "中", high: "高", critical: "緊急" };

function StatusBadge({ status }: { status: string }) {
  const c = STATUS_CONF[status] || { bg: "#F3F4F6", color: "#6B7280", border: "#E5E7EB" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: c.bg, color: c.color, border: `1px solid ${c.border}`, whiteSpace: "nowrap", letterSpacing: "0.01em" }}>
      {CANDIDATE_STATUS_LABELS[status as CandidateStatus] ?? status}
    </span>
  );
}

function RiskBadge({ risk }: { risk: string }) {
  const c = RISK_CONF[risk] || RISK_CONF.low;
  const pulse = risk === "high" || risk === "critical";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: c.bg, color: c.color, whiteSpace: "nowrap" }}>
      <span className={pulse ? "mf-pulse" : ""} style={{ width: "6px", height: "6px", borderRadius: "50%", background: c.dot, flexShrink: 0, display: "inline-block" }} />
      {RISK_LABEL[risk] ?? risk}
    </span>
  );
}

// ─── Icon paths ───────────────────────────────────────────────────────────────
const SEARCH_PATH = "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z";
const PLUS_PATH   = "M12 4v16m8-8H4";
const CHEVRON_R   = "M9 5l7 7-7 7";
const CHEVRON_D   = "M19 9l-7 7-7-7";

const ALL_STATUSES = ["全ステータス", "新規応募", "書類確認中", "面談予定", "面談済み", "施設紹介中", "施設面接中", "内定", "内定承諾", "入職準備中", "入職済み", "定着支援中"];
const STATUS_TO_KEY: Record<string, string> = {
  "新規応募": "new_application", "書類確認中": "screening", "面談予定": "interview_scheduled",
  "面談済み": "interview_completed", "施設紹介中": "recommended_to_facility", "施設面接中": "facility_interview",
  "内定": "offer", "内定承諾": "offer_accepted", "入職準備中": "pre_onboarding",
  "入職済み": "joined", "定着支援中": "retention_support",
};
const RISK_OPTIONS = ["全リスク", "低", "中", "高", "緊急"];
const RISK_TO_KEY: Record<string, string> = { "低": "low", "中": "medium", "高": "high", "緊急": "critical" };

const COL = "2.2fr 80px 120px 54px 140px 70px 1fr 90px 32px";

export default function CandidatesPage() {
  const [search, setSearch]         = useState("");
  const [statusF, setStatusF]       = useState("全ステータス");
  const [riskF, setRiskF]           = useState("全リスク");
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [focused, setFocused]       = useState(false);

  const filtered = useMemo(() => mockCandidates.filter(c => {
    const q = search.toLowerCase();
    const ms = !q || c.fullName.includes(search) || c.romanName.toLowerCase().includes(q) || c.nationality.includes(search);
    const mst = statusF === "全ステータス" || c.status === STATUS_TO_KEY[statusF];
    const mr  = riskF   === "全リスク"     || c.retentionRisk === RISK_TO_KEY[riskF];
    return ms && mst && mr;
  }), [search, statusF, riskF]);

  return (
    <div style={{ maxWidth: "1400px" }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <span style={{ fontSize: "13px", color: "#7C8DB5" }}>
          {filtered.length}名の候補者{filtered.length < mockCandidates.length ? "（フィルター中）" : ""}
        </span>
        <button style={{
          display: "flex", alignItems: "center", gap: "7px",
          padding: "9px 18px", background: "linear-gradient(135deg, #4F5BD5, #3A0CA3)",
          border: "none", borderRadius: "9px", color: "white",
          fontSize: "13.5px", fontWeight: 600, cursor: "pointer",
          boxShadow: "0 4px 14px rgba(79,91,213,0.38)",
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={PLUS_PATH} />
          </svg>
          候補者登録
        </button>
      </div>

      {/* Filter bar */}
      <div style={{ background: "white", borderRadius: "12px", padding: "12px 14px", border: "1px solid #EDF0F9", marginBottom: "12px", display: "flex", gap: "10px", alignItems: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.03)" }}>
        {/* Search */}
        <div style={{ position: "relative", flex: 1 }}>
          <div style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", opacity: focused ? 0.8 : 0.4 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4F5BD5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d={SEARCH_PATH} />
            </svg>
          </div>
          <input
            type="text" placeholder="名前・国籍で検索..." value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={e => { setFocused(true); (e.target as HTMLInputElement).style.borderColor = "#4F5BD5"; (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(79,91,213,0.12)"; }}
            onBlur={e => { setFocused(false); (e.target as HTMLInputElement).style.borderColor = "#E8ECF5"; (e.target as HTMLInputElement).style.boxShadow = "none"; }}
            style={{ width: "100%", height: "40px", paddingLeft: "38px", paddingRight: "12px", border: "1px solid #E8ECF5", borderRadius: "9px", fontSize: "13.5px", color: "#1A1F36", background: "white", outline: "none", fontFamily: "inherit", transition: "border-color 0.15s, box-shadow 0.15s" }}
          />
        </div>
        {/* Status filter */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <select value={statusF} onChange={e => setStatusF(e.target.value)} style={{ height: "40px", padding: "0 32px 0 12px", border: "1px solid #E8ECF5", borderRadius: "9px", fontSize: "13px", color: "#4A5568", background: "white", outline: "none", cursor: "pointer", fontFamily: "inherit", appearance: "none" }}>
            {ALL_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CAABB" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CHEVRON_D} /></svg>
          </div>
        </div>
        {/* Risk filter */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <select value={riskF} onChange={e => setRiskF(e.target.value)} style={{ height: "40px", padding: "0 32px 0 12px", border: "1px solid #E8ECF5", borderRadius: "9px", fontSize: "13px", color: "#4A5568", background: "white", outline: "none", cursor: "pointer", fontFamily: "inherit", appearance: "none" }}>
            {RISK_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CAABB" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CHEVRON_D} /></svg>
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: COL, padding: "10px 20px", background: "#F8FAFF", borderBottom: "1px solid #EDF0F9", gap: "8px" }}>
          {["氏名", "国籍", "在留資格", "日本語", "ステータス", "リスク", "次回対応", "担当", ""].map((h, i) => (
            <span key={i} style={{ fontSize: "11.5px", fontWeight: 600, color: "#8B97B8", letterSpacing: "0.03em", textTransform: "uppercase" }}>{h}</span>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding: "48px", textAlign: "center", color: "#B0BCDA", fontSize: "14px" }}>該当する候補者が見つかりません</div>
        ) : filtered.map((c, idx) => {
          const expanded = expandedRow === c.id;
          const hovered  = hoveredRow  === c.id;
          return (
            <div key={c.id} style={{ borderBottom: idx < filtered.length - 1 ? "1px solid #F4F6FB" : "none", animation: `mfSlideUp 0.3s ease ${idx * 40}ms both` }}>
              <div
                onClick={() => setExpandedRow(expanded ? null : c.id)}
                onMouseEnter={() => setHoveredRow(c.id)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  display: "grid", gridTemplateColumns: COL,
                  padding: "13px 20px", cursor: "pointer",
                  background: hovered ? "#F8FAFF" : "white",
                  borderLeft: `3px solid ${hovered || expanded ? "#4F5BD5" : "transparent"}`,
                  transition: "all 0.15s ease", alignItems: "center", gap: "8px",
                }}
              >
                <div>
                  <div style={{ fontSize: "13.5px", fontWeight: 600, color: "#1A1F36", lineHeight: 1.3 }}>{c.fullName}</div>
                  <div style={{ fontSize: "11px", color: "#B0BCDA", marginTop: "2px" }}>{c.romanName}</div>
                </div>
                <span style={{ fontSize: "13px", color: "#4A5568" }}>{c.nationality}</span>
                <span style={{ fontSize: "12px", color: "#6B7A99" }}>{c.residenceStatus}</span>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#1A1F36", background: "#F4F6FB", padding: "2px 8px", borderRadius: "6px", display: "inline-block", textAlign: "center" }}>
                  {c.japaneseLevel}
                </span>
                <StatusBadge status={c.status} />
                <RiskBadge risk={c.retentionRisk} />
                <div>
                  <div style={{ fontSize: "12.5px", color: "#4A5568", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "160px" }}>{c.nextAction}</div>
                  <div style={{ fontSize: "11px", color: "#B0BCDA", marginTop: "1px" }}>{c.nextActionDate}</div>
                </div>
                <span style={{ fontSize: "12.5px", color: "#6B7A99" }}>{c.assignedStaff}</span>
                <div style={{ display: "flex", justifyContent: "center", color: "#B0BCDA", transition: "transform 0.2s", transform: expanded ? "rotate(90deg)" : "rotate(0)" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d={CHEVRON_R} />
                  </svg>
                </div>
              </div>

              {/* Expanded panel */}
              {expanded && (
                <div style={{ padding: "14px 20px 16px 36px", background: "linear-gradient(to right, #F8FAFF, #FAFBFF)", borderTop: "1px solid #EDF0F9", animation: "mfSlideUp 0.2s ease both" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "12px" }}>
                    {[
                      { label: "次回アクション",        value: c.nextAction ?? "—" },
                      { label: "期日",                  value: c.nextActionDate ?? "—" },
                      { label: "担当コーディネーター",  value: c.assignedStaff ?? "—" },
                    ].map(item => (
                      <div key={item.label}>
                        <div style={{ fontSize: "11px", color: "#B0BCDA", marginBottom: "4px", letterSpacing: "0.02em" }}>{item.label}</div>
                        <div style={{ fontSize: "13.5px", fontWeight: 500, color: "#1A1F36" }}>{item.value}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button style={{ padding: "7px 14px", borderRadius: "8px", border: "1px solid #C7D2FE", background: "#EEF2FF", color: "#4338CA", fontSize: "12.5px", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>メッセージ送信</button>
                    <button style={{ padding: "7px 14px", borderRadius: "8px", border: "1px solid #E8ECF5", background: "white", color: "#6B7A99", fontSize: "12.5px", fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>詳細を開く</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
