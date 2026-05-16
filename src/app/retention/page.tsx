"use client";

import { useState, useEffect } from "react";
import { mockRetentionChecks } from "@/lib/mock-data";
import { FOLLOW_UP_TIMING_LABELS } from "@/types/retention";
import type { RetentionRisk } from "@/types/candidate";

// ─── Count-up hook ────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1000, delay = 0): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let raf: number;
    const timeout = setTimeout(() => {
      let start: number | null = null;
      const step = (ts: number) => {
        if (!start) start = ts;
        const t = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        setCount(Math.round(target * ease));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => { clearTimeout(timeout); cancelAnimationFrame(raf); };
  }, [target, duration, delay]);
  return count;
}

// ─── Risk configs ─────────────────────────────────────────────────────────────
const RISK_CONF: Record<RetentionRisk, { color: string; dot: string; bg: string; border: string; label: string }> = {
  low:      { color: "#15803D", dot: "#22C55E", bg: "#F0FDF4", border: "#BBF7D0", label: "低" },
  medium:   { color: "#B45309", dot: "#F59E0B", bg: "#FFFBEB", border: "#FDE68A", label: "中" },
  high:     { color: "#C2410C", dot: "#F97316", bg: "#FFF7ED", border: "#FED7AA", label: "高" },
  critical: { color: "#991B1B", dot: "#EF4444", bg: "#FEF2F2", border: "#FECACA", label: "緊急" },
};

const CARD_CONF = [
  { key: "low" as RetentionRisk,      label: "低リスク", gradBg: "linear-gradient(135deg,#F0FDF4,#DCFCE7)" },
  { key: "medium" as RetentionRisk,   label: "中リスク", gradBg: "linear-gradient(135deg,#FFFBEB,#FEF3C7)" },
  { key: "high" as RetentionRisk,     label: "高リスク", gradBg: "linear-gradient(135deg,#FFF7ED,#FFEDD5)" },
  { key: "critical" as RetentionRisk, label: "緊急",     gradBg: "linear-gradient(135deg,#FEF2F2,#FEE2E2)" },
];

// ─── Icon paths ───────────────────────────────────────────────────────────────
const WARNING_PATH  = "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z";
const CHEVRON_R     = "M9 5l7 7-7 7";

// ─── Summary card ─────────────────────────────────────────────────────────────
function RiskSummaryCard({ rkey, label, count, gradBg, idx }: { rkey: RetentionRisk; label: string; count: number; gradBg: string; idx: number }) {
  const animCount = useCountUp(count, 1000, idx * 90);
  const [hover, setHover] = useState(false);
  const rc = RISK_CONF[rkey];
  const pulse = rkey === "high" || rkey === "critical";
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        flex: 1, background: gradBg, borderRadius: "14px", padding: "20px 22px",
        border: `1px solid ${rc.border}`,
        boxShadow: hover ? "0 8px 24px rgba(0,0,0,0.1)" : "0 1px 4px rgba(0,0,0,0.04)",
        transform: hover ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.22s cubic-bezier(0.22,1,0.36,1)", cursor: "default",
        animation: `mfSlideUp 0.4s ease ${idx * 80}ms both`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
        <div className={pulse ? "mf-pulse" : ""} style={{ width: "8px", height: "8px", borderRadius: "50%", background: rc.dot, flexShrink: 0 }} />
        <span style={{ fontSize: "13px", fontWeight: 600, color: rc.color }}>{label}</span>
      </div>
      <div style={{ fontSize: "48px", fontWeight: 900, color: rc.color, lineHeight: 1, letterSpacing: "-0.05em", fontVariantNumeric: "tabular-nums" }}>
        {animCount}
      </div>
      <div style={{ fontSize: "12px", color: rc.color, opacity: 0.65, marginTop: "5px" }}>名</div>
    </div>
  );
}

// ─── Milestone badge ──────────────────────────────────────────────────────────
function MilestoneBadge({ days }: { days: number }) {
  if (days >= 1095) return <span style={{ fontSize: "10.5px", background: "#FEF9C3", color: "#854D0E", border: "1px solid #FDE047", padding: "1px 7px", borderRadius: "10px", fontWeight: 700, marginLeft: "7px", verticalAlign: "middle" }}>3年★</span>;
  if (days >= 730)  return <span style={{ fontSize: "10.5px", background: "#E0F2FE", color: "#0369A1", border: "1px solid #BAE6FD", padding: "1px 7px", borderRadius: "10px", fontWeight: 700, marginLeft: "7px", verticalAlign: "middle" }}>2年★</span>;
  if (days >= 365)  return <span style={{ fontSize: "10.5px", background: "#DCFCE7", color: "#166534", border: "1px solid #86EFAC", padding: "1px 7px", borderRadius: "10px", fontWeight: 700, marginLeft: "7px", verticalAlign: "middle" }}>1年達成★</span>;
  if (days >= 100)  return <span style={{ fontSize: "10.5px", background: "#EEF2FF", color: "#4338CA", border: "1px solid #C7D2FE", padding: "1px 7px", borderRadius: "10px", fontWeight: 600, marginLeft: "7px", verticalAlign: "middle" }}>100日</span>;
  return null;
}

// ─── Workday progress bar ─────────────────────────────────────────────────────
function WorkdayBar({ days }: { days: number }) {
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 600);
    return () => clearTimeout(t);
  }, []);
  if (!days) return null;
  const pct   = Math.min((days / 1095) * 100, 100);
  const color = pct >= 66 ? "#8B5CF6" : pct >= 33 ? "#4F5BD5" : "#0EA5E9";
  return (
    <div style={{ marginTop: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
        <span style={{ fontSize: "10.5px", color: "#B0BCDA" }}>勤続マイルストーン（3年）</span>
        <span style={{ fontSize: "10.5px", color: "#B0BCDA", fontWeight: 600 }}>{days}日</span>
      </div>
      <div style={{ height: "6px", background: "#EDF0F9", borderRadius: "4px", overflow: "hidden" }}>
        <div style={{
          height: "100%",
          background: `linear-gradient(90deg, ${color}, ${color}CC)`,
          borderRadius: "4px",
          width: filled ? `${pct}%` : "0%",
          transition: "width 0.8s cubic-bezier(0.22,1,0.36,1)",
        }} />
      </div>
    </div>
  );
}

// ─── Risk badge ───────────────────────────────────────────────────────────────
function RiskBadge({ risk }: { risk: RetentionRisk }) {
  const rc = RISK_CONF[risk];
  const pulse = risk === "high" || risk === "critical";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: rc.bg, color: rc.color, whiteSpace: "nowrap" }}>
      <span className={pulse ? "mf-pulse" : ""} style={{ width: "6px", height: "6px", borderRadius: "50%", background: rc.dot, flexShrink: 0, display: "inline-block" }} />
      {rc.label}
    </span>
  );
}

// ─── Retention row ────────────────────────────────────────────────────────────
const COL = "1.8fr 2fr 90px 74px 110px 80px 1fr 1.2fr 28px";

function RetentionRow({ entry, idx }: { entry: typeof mockRetentionChecks[0]; idx: number }) {
  const [hover, setHover]       = useState(false);
  const [expanded, setExpanded] = useState(false);
  const rc          = RISK_CONF[entry.risk];
  const isHighRisk  = entry.risk === "high" || entry.risk === "critical";

  return (
    <div style={{ borderBottom: "1px solid #F4F6FB", animation: `mfSlideUp 0.3s ease ${idx * 50}ms both` }}>
      <div
        onClick={() => setExpanded(!expanded)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          display: "grid", gridTemplateColumns: COL,
          padding: "13px 20px", cursor: "pointer",
          background: isHighRisk ? (hover ? "#FFF5F5" : "rgba(254,242,242,0.5)") : (hover ? "#F8FAFF" : "white"),
          borderLeft: `3px solid ${isHighRisk ? "#FCA5A5" : (hover || expanded ? "#4F5BD5" : "transparent")}`,
          transition: "all 0.15s ease", alignItems: "center", gap: "8px",
        }}
      >
        {/* Name + milestone */}
        <div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontSize: "13.5px", fontWeight: 600, color: "#1A1F36", lineHeight: 1.3 }}>{entry.candidateName}</span>
            <MilestoneBadge days={entry.daysWorked} />
          </div>
        </div>
        <span style={{ fontSize: "12px", color: "#6B7A99", lineHeight: 1.4 }}>{entry.facilityName}</span>
        <span style={{ fontSize: "12px", color: "#6B7A99" }}>{entry.joinedDate}</span>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#1A1F36" }}>{entry.daysWorked > 0 ? `${entry.daysWorked}日` : "入職前"}</span>
        <span style={{ fontSize: "12px", color: "#6B7A99", background: "#F4F6FB", padding: "3px 9px", borderRadius: "7px", display: "inline-block" }}>
          {FOLLOW_UP_TIMING_LABELS[entry.timing]}
        </span>
        {/* Risk */}
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          {isHighRisk && (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={rc.dot} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d={WARNING_PATH} />
            </svg>
          )}
          <RiskBadge risk={entry.risk} />
        </div>
        {/* Risk factors */}
        <div>
          {entry.riskFactors.length > 0 ? (
            <div>
              {entry.riskFactors.slice(0, 2).map((f, i) => (
                <div key={i} style={{ fontSize: "12px", color: "#6B7A99", lineHeight: 1.5 }}>• {f}</div>
              ))}
              {entry.riskFactors.length > 2 && <div style={{ fontSize: "11px", color: "#B0BCDA" }}>他{entry.riskFactors.length - 2}件</div>}
            </div>
          ) : (
            <span style={{ fontSize: "12px", color: "#D1D8E8" }}>なし</span>
          )}
        </div>
        {/* Next action */}
        <div>
          <div style={{ fontSize: "12.5px", color: "#4A5568", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "170px" }}>{entry.nextAction}</div>
          <div style={{ fontSize: "11px", color: "#B0BCDA", marginTop: "2px" }}>{entry.scheduledDate}</div>
        </div>
        {/* Chevron */}
        <div style={{ display: "flex", justifyContent: "center", color: "#B0BCDA", transition: "transform 0.2s", transform: expanded ? "rotate(90deg)" : "rotate(0)" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d={CHEVRON_R} />
          </svg>
        </div>
      </div>

      {/* Expanded panel */}
      {expanded && (
        <div style={{ padding: "16px 20px 20px 40px", background: "linear-gradient(to right, #F8FAFF, #FAFBFF)", borderTop: "1px solid #EDF0F9", animation: "mfSlideUp 0.2s ease both" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "14px" }}>
            <div>
              <div style={{ fontSize: "11px", color: "#B0BCDA", marginBottom: "8px", letterSpacing: "0.03em", textTransform: "uppercase" }}>リスク要因</div>
              {entry.riskFactors.length > 0 ? entry.riskFactors.map((f, i) => (
                <div key={i} style={{ fontSize: "13px", color: "#4A5568", display: "flex", gap: "7px", marginBottom: "5px", lineHeight: 1.4 }}>
                  <span style={{ color: rc.dot, flexShrink: 0, marginTop: "2px" }}>•</span>{f}
                </div>
              )) : <span style={{ fontSize: "13px", color: "#B0BCDA" }}>特になし</span>}
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#B0BCDA", marginBottom: "8px", letterSpacing: "0.03em", textTransform: "uppercase" }}>次回アクション</div>
              <div style={{ fontSize: "13.5px", fontWeight: 500, color: "#1A1F36", lineHeight: 1.5 }}>{entry.nextAction}</div>
              <div style={{ fontSize: "12px", color: "#B0BCDA", marginTop: "6px" }}>{entry.scheduledDate}</div>
              <WorkdayBar days={entry.daysWorked} />
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#B0BCDA", marginBottom: "8px", letterSpacing: "0.03em", textTransform: "uppercase" }}>フォロー設定</div>
              <div style={{ fontSize: "13.5px", color: "#1A1F36", fontWeight: 500 }}>{FOLLOW_UP_TIMING_LABELS[entry.timing]}</div>
              <div style={{ fontSize: "12px", color: "#B0BCDA", marginTop: "4px" }}>入職日: {entry.joinedDate}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button style={{ padding: "7px 14px", borderRadius: "8px", border: "1px solid #C7D2FE", background: "#EEF2FF", color: "#4338CA", fontSize: "12.5px", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>面談記録を追加</button>
            <button style={{ padding: "7px 14px", borderRadius: "8px", border: "1px solid #E8ECF5", background: "white", color: "#6B7A99", fontSize: "12.5px", fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>メッセージ送信</button>
            {isHighRisk && (
              <button style={{ padding: "7px 16px", borderRadius: "8px", border: "none", background: "linear-gradient(135deg, #EF4444, #DC2626)", color: "white", fontSize: "12.5px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 12px rgba(239,68,68,0.38)", letterSpacing: "-0.01em" }}>緊急対応を開始</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function RetentionPage() {
  const riskCounts = {
    low:      mockRetentionChecks.filter(r => r.risk === "low").length,
    medium:   mockRetentionChecks.filter(r => r.risk === "medium").length,
    high:     mockRetentionChecks.filter(r => r.risk === "high").length,
    critical: mockRetentionChecks.filter(r => r.risk === "critical").length,
  };

  const RISK_ORDER: Record<RetentionRisk, number> = { critical: 0, high: 1, medium: 2, low: 3 };
  const sorted = [...mockRetentionChecks].sort((a, b) => RISK_ORDER[a.risk] - RISK_ORDER[b.risk]);

  return (
    <div style={{ maxWidth: "1400px" }}>
      {/* Risk summary cards */}
      <div style={{ display: "flex", gap: "14px", marginBottom: "20px" }}>
        {CARD_CONF.map((conf, i) => (
          <RiskSummaryCard
            key={conf.key}
            rkey={conf.key}
            label={conf.label}
            count={riskCounts[conf.key]}
            gradBg={conf.gradBg}
            idx={i}
          />
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #EDF0F9" }}>
          <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36" }}>定着支援一覧</h2>
          <span style={{ fontSize: "12px", color: "#7C8DB5", background: "#F4F6FB", padding: "3px 10px", borderRadius: "20px" }}>{sorted.length}名</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: COL, padding: "10px 20px", background: "#F8FAFF", borderBottom: "1px solid #EDF0F9", gap: "8px" }}>
          {["スタッフ", "施設", "入職日", "勤続", "フォロータイミング", "リスク", "リスク要因", "次回アクション", ""].map((h, i) => (
            <span key={i} style={{ fontSize: "11.5px", fontWeight: 600, color: "#8B97B8", letterSpacing: "0.03em" }}>{h}</span>
          ))}
        </div>
        {sorted.map((entry, idx) => <RetentionRow key={entry.id} entry={entry} idx={idx} />)}
      </div>
    </div>
  );
}
