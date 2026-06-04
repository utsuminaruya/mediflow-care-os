"use client";

import { useState } from "react";
import { mockPlacements } from "@/lib/mock-data";
import { PLACEMENT_STATUS_LABELS, type PlacementStatus } from "@/types/placement";

const KANBAN_CONF: { status: PlacementStatus; phase: "entry" | "mid" | "offer" | "joined"; accent: string; bg: string; border: string }[] = [
  { status: "candidate_selected",   phase: "entry",  accent: "#4F5BD5", bg: "#EEF2FF", border: "#C7D2FE" },
  { status: "recommendation_sent",  phase: "entry",  accent: "#6366F1", bg: "#F5F3FF", border: "#DDD6FE" },
  { status: "interview_scheduling", phase: "mid",    accent: "#0EA5E9", bg: "#E0F2FE", border: "#BAE6FD" },
  { status: "interview_scheduled",  phase: "mid",    accent: "#0891B2", bg: "#ECFEFF", border: "#A5F3FC" },
  { status: "interview_completed",  phase: "mid",    accent: "#0E7490", bg: "#F0F9FF", border: "#BAE6FD" },
  { status: "offer",                phase: "offer",  accent: "#10B981", bg: "#F0FDF4", border: "#A7F3D0" },
  { status: "offer_accepted",       phase: "offer",  accent: "#059669", bg: "#DCFCE7", border: "#6EE7B7" },
  { status: "pre_onboarding",       phase: "joined", accent: "#8B5CF6", bg: "#F5F3FF", border: "#DDD6FE" },
  { status: "joined",               phase: "joined", accent: "#7C3AED", bg: "#EDE9FE", border: "#C4B5FD" },
];

const CHEVRON_D = "M19 9l-7 7-7-7";
const CAL_PATH  = "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z";
const CLOCK_PATH= "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z";

const STATUS_CONF: Partial<Record<PlacementStatus, { bg: string; color: string; border: string }>> = {
  candidate_selected:   { bg: "#EEF2FF", color: "#4338CA", border: "#C7D2FE" },
  recommendation_sent:  { bg: "#F5F3FF", color: "#6D28D9", border: "#DDD6FE" },
  interview_scheduling: { bg: "#E0F2FE", color: "#0369A1", border: "#BAE6FD" },
  interview_scheduled:  { bg: "#ECFEFF", color: "#0E7490", border: "#A5F3FC" },
  interview_completed:  { bg: "#F0FDF4", color: "#166534", border: "#BBF7D0" },
  offer:                { bg: "#F0FDF4", color: "#15803D", border: "#86EFAC" },
  offer_accepted:       { bg: "#DCFCE7", color: "#15803D", border: "#4ADE80" },
  pre_onboarding:       { bg: "#FEFCE8", color: "#854D0E", border: "#FDE047" },
  joined:               { bg: "#EDE9FE", color: "#6D28D9", border: "#C4B5FD" },
};

type ViewMode = "kanban" | "list";

export default function PlacementsPage() {
  const [view, setView] = useState<ViewMode>("kanban");

  const activeStatuses = KANBAN_CONF.map(c => c.status);
  const active = mockPlacements.filter(p => activeStatuses.includes(p.status));

  return (
    <div style={{ maxWidth: "1400px" }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <span style={{ fontSize: "13px", color: "#7C8DB5" }}>進行中: {active.length} 件の採用進捗</span>
        <div style={{ display: "flex", background: "white", border: "1px solid #EDF0F9", borderRadius: "9px", overflow: "hidden" }}>
          {(["kanban", "list"] as ViewMode[]).map((v, i) => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: "7px 16px", border: "none", cursor: "pointer", fontFamily: "inherit",
                fontSize: "13px", fontWeight: 500,
                background: view === v ? "#4F5BD5" : "transparent",
                color: view === v ? "white" : "#7C8DB5",
                borderRight: i === 0 ? "1px solid #EDF0F9" : "none",
                transition: "all 0.15s",
              }}
            >
              {v === "kanban" ? "カンバン" : "リスト"}
            </button>
          ))}
        </div>
      </div>

      {view === "kanban" ? (
        /* ── Kanban ── */
        <div style={{ overflowX: "auto", paddingBottom: "16px" }}>
          <div style={{ display: "flex", gap: "12px", minWidth: `${KANBAN_CONF.length * 220}px` }}>
            {KANBAN_CONF.map(col => {
              const cards = mockPlacements.filter(p => p.status === col.status);
              return (
                <div key={col.status} style={{ flex: 1, minWidth: "200px" }}>
                  {/* Column header */}
                  <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "8px 12px", borderRadius: "9px 9px 0 0",
                    background: col.bg, border: `1px solid ${col.border}`, borderBottom: "none",
                  }}>
                    <span style={{ fontSize: "11.5px", fontWeight: 600, color: col.accent }}>{PLACEMENT_STATUS_LABELS[col.status]}</span>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: col.accent, background: "white", padding: "1px 7px", borderRadius: "8px" }}>{cards.length}</span>
                  </div>
                  {/* Cards */}
                  <div style={{ minHeight: "120px", borderRadius: "0 0 9px 9px", border: `1px solid ${col.border}`, borderTop: `2px solid ${col.accent}`, padding: "8px", display: "flex", flexDirection: "column", gap: "8px", background: "white" }}>
                    {cards.map((p, i) => (
                      <div key={p.id} style={{
                        background: "white", borderRadius: "10px",
                        border: "1px solid #EDF0F9", padding: "11px 12px",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                        animation: `mfSlideUp 0.3s ease ${i * 40}ms both`,
                      }}>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#1A1F36", marginBottom: "3px", lineHeight: 1.3 }}>{p.candidateName}</div>
                        <div style={{ fontSize: "11.5px", color: "#7C8DB5", marginBottom: "8px", lineHeight: 1.4 }}>{p.facilityName}</div>
                        {p.interviewDate && (
                          <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11.5px", color: "#6D28D9", marginBottom: "3px" }}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CAL_PATH} /></svg>
                            面接: {p.interviewDate}
                          </div>
                        )}
                        {p.nextActionDate && (
                          <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11.5px", color: "#B45309", marginBottom: "3px" }}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CLOCK_PATH} /></svg>
                            {p.nextActionDate}
                          </div>
                        )}
                        <div style={{ fontSize: "11px", color: "#B0BCDA", marginTop: "4px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.nextAction}</div>
                        <div style={{ fontSize: "11px", color: "#C7D0E8", marginTop: "2px" }}>{p.assignedStaff}</div>
                      </div>
                    ))}
                    {cards.length === 0 && (
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60px", fontSize: "12px", color: "#D1D8E8" }}>なし</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* ── List ── */
        <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #EDF0F9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36" }}>全件一覧</h2>
            <span style={{ fontSize: "12px", color: "#7C8DB5", background: "#F4F6FB", padding: "3px 10px", borderRadius: "20px" }}>{mockPlacements.length}件</span>
          </div>
          {/* Header row */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 130px 100px 1fr 90px", padding: "10px 20px", background: "#F8FAFF", borderBottom: "1px solid #EDF0F9", gap: "8px" }}>
            {["候補者", "施設", "ステータス", "面接日", "次回アクション", "担当"].map((h, i) => (
              <span key={i} style={{ fontSize: "11.5px", fontWeight: 600, color: "#8B97B8", letterSpacing: "0.03em", textTransform: "uppercase" }}>{h}</span>
            ))}
          </div>
          {mockPlacements.map((p, idx) => {
            const sc = STATUS_CONF[p.status] || { bg: "#F4F6FB", color: "#6B7280", border: "#E5E7EB" };
            return (
              <div key={p.id} style={{
                display: "grid", gridTemplateColumns: "2fr 2fr 130px 100px 1fr 90px",
                padding: "13px 20px", borderBottom: idx < mockPlacements.length - 1 ? "1px solid #F4F6FB" : "none",
                alignItems: "center", gap: "8px", animation: `mfSlideUp 0.3s ease ${idx * 35}ms both`,
              }}>
                <span style={{ fontSize: "13.5px", fontWeight: 600, color: "#1A1F36" }}>{p.candidateName}</span>
                <span style={{ fontSize: "12.5px", color: "#6B7A99" }}>{p.facilityName}</span>
                <span style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: sc.bg, color: sc.color, border: `1px solid ${sc.border}`, whiteSpace: "nowrap" }}>
                  {PLACEMENT_STATUS_LABELS[p.status]}
                </span>
                <span style={{ fontSize: "12px", color: "#6B7A99" }}>{p.interviewDate || "—"}</span>
                <div>
                  <div style={{ fontSize: "12.5px", color: "#4A5568", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "200px" }}>{p.nextAction}</div>
                  {p.nextActionDate && <div style={{ fontSize: "11px", color: "#B0BCDA", marginTop: "1px" }}>{p.nextActionDate}</div>}
                </div>
                <span style={{ fontSize: "12px", color: "#7C8DB5" }}>{p.assignedStaff}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
