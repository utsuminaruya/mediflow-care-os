"use client";

import { useState, useEffect } from "react";
import { mockCandidates } from "@/lib/mock-data";

// ─── Count-up hook ───────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1200, delay = 0): number {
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

// ─── Icon paths ──────────────────────────────────────────────────────────────
const ICONS: Record<string, string> = {
  users:    "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  chat:     "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  building: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  star:     "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  trendUp:  "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  heart:    "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  warning:  "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
  filter:   "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z",
  check:    "M5 13l4 4L19 7",
};

function SvgIcon({ name, size = 16, color = "currentColor" }: { name: string; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICONS[name] || ""} />
    </svg>
  );
}

// ─── Stat card ───────────────────────────────────────────────────────────────
const STAT_CONF = [
  { key: "registered",       label: "登録候補者数", icon: "users",   accent: "#4F5BD5", iconBg: "#EEF2FF", unit: "名" },
  { key: "interviews",       label: "面談予定数",   icon: "chat",    accent: "#7C3AED", iconBg: "#F5F3FF", unit: "名" },
  { key: "facilityIntro",    label: "施設紹介中",   icon: "building",accent: "#0891B2", iconBg: "#ECFEFF", unit: "名" },
  { key: "offers",           label: "内定数",       icon: "star",    accent: "#059669", iconBg: "#ECFDF5", unit: "名" },
  { key: "employed",         label: "入職済み",     icon: "trendUp", accent: "#10B981", iconBg: "#D1FAE5", unit: "名" },
  { key: "retentionSupport", label: "定着支援中",   icon: "heart",   accent: "#DB2777", iconBg: "#FDF2F8", unit: "名" },
  { key: "highRisk",         label: "離職リスク高", icon: "warning", accent: "#EF4444", iconBg: "#FEF2F2", unit: "名" },
  { key: "weeklyActions",    label: "今週対応必要", icon: "filter",  accent: "#F59E0B", iconBg: "#FFFBEB", unit: "件" },
];

function StatCard({ conf, value, idx }: { conf: typeof STAT_CONF[0]; value: number; idx: number }) {
  const count = useCountUp(value, 1200, idx * 70);
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "white", borderRadius: "14px", padding: "18px 20px 16px",
        boxShadow: hover ? "0 10px 28px rgba(0,0,0,0.1), 0 3px 8px rgba(0,0,0,0.05)" : "0 1px 4px rgba(0,0,0,0.05)",
        border: "1px solid #EDF0F9", borderTop: `3px solid ${conf.accent}`,
        transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
        transform: hover ? "translateY(-3px)" : "translateY(0)",
        animation: `mfSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) ${idx * 55}ms both`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
        <span style={{ fontSize: "12.5px", color: "#7C8DB5", fontWeight: 500, lineHeight: 1.3 }}>{conf.label}</span>
        <div style={{
          width: "32px", height: "32px", borderRadius: "9px", background: conf.iconBg,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <SvgIcon name={conf.icon} size={16} color={conf.accent} />
        </div>
      </div>
      <div style={{ fontSize: "38px", fontWeight: 800, color: "#1A1F36", lineHeight: 1, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
        {count}
      </div>
      <div style={{ fontSize: "12px", color: "#B0BCDA", marginTop: "4px" }}>{conf.unit}</div>
    </div>
  );
}

// ─── Pipeline bar ─────────────────────────────────────────────────────────────
const PHASE_GRADIENT: Record<string, string> = {
  entry:  "linear-gradient(90deg, #6366F1, #818CF8)",
  mid:    "linear-gradient(90deg, #0EA5E9, #38BDF8)",
  offer:  "linear-gradient(90deg, #10B981, #34D399)",
  hired:  "linear-gradient(90deg, #8B5CF6, #A78BFA)",
};

function PipelineBar({ stage, count, phase, idx, maxCount }: { stage: string; count: number; phase: string; idx: number; maxCount: number }) {
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 350 + idx * 55);
    return () => clearTimeout(t);
  }, [idx]);
  const pct = Math.max((count / Math.max(maxCount, 1)) * 100, 0);
  const grad = PHASE_GRADIENT[phase] || PHASE_GRADIENT.entry;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", animation: `mfSlideUp 0.3s ease ${350 + idx * 45}ms both` }}>
      <span style={{ minWidth: "76px", fontSize: "12px", color: "#8B97B8", textAlign: "right", flexShrink: 0, lineHeight: 1.3 }}>{stage}</span>
      <div style={{ flex: 1, height: "28px", background: "#F4F6FB", borderRadius: "8px", overflow: "hidden", position: "relative" }}>
        <div style={{
          position: "absolute", inset: 0, background: grad, borderRadius: "8px",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "white", fontSize: "12px", fontWeight: 600, letterSpacing: "-0.01em",
          width: filled ? `${pct}%` : "0%",
          minWidth: filled && count > 0 ? "48px" : "0",
          transition: "width 0.75s cubic-bezier(0.22,1,0.36,1)",
          overflow: "hidden", whiteSpace: "nowrap",
        }}>
          {filled && count > 0 ? `${count}名` : ""}
        </div>
      </div>
      <span style={{ minWidth: "18px", fontSize: "12px", color: "#B0BCDA", textAlign: "right", flexShrink: 0 }}>{count}</span>
    </div>
  );
}

// ─── Risk row ─────────────────────────────────────────────────────────────────
function RiskRow({ label, count, total, color, dot, bg, border, idx }: {
  label: string; count: number; total: number; color: string; dot: string; bg: string; border: string; idx: number;
}) {
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 250 + idx * 100);
    return () => clearTimeout(t);
  }, [idx]);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "10px",
      padding: "9px 12px", borderRadius: "10px", background: bg, border: `1px solid ${border}`,
      marginBottom: "8px", animation: `mfSlideUp 0.35s ease ${250 + idx * 80}ms both`,
    }}>
      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: dot, flexShrink: 0 }} />
      <span style={{ fontSize: "13px", color, fontWeight: 600, flex: 1 }}>{label}</span>
      <div style={{ flex: 2, height: "5px", background: "rgba(0,0,0,0.06)", borderRadius: "4px", overflow: "hidden" }}>
        <div style={{
          height: "100%", background: dot, borderRadius: "4px",
          width: filled ? `${(count / Math.max(total, 1)) * 100}%` : "0%",
          transition: "width 0.8s cubic-bezier(0.22,1,0.36,1)",
        }} />
      </div>
      <span style={{ fontSize: "16px", fontWeight: 800, color, minWidth: "34px", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{count}名</span>
    </div>
  );
}

// ─── Weekly task ─────────────────────────────────────────────────────────────
interface Task { id: number; text: string; done: boolean; urgent: boolean }
function WeeklyTask({ task, onToggle }: { task: Task; onToggle: (id: number) => void }) {
  const [pressed, setPressed] = useState(false);
  return (
    <div
      onClick={() => { setPressed(true); setTimeout(() => { setPressed(false); onToggle(task.id); }, 120); }}
      style={{
        display: "flex", alignItems: "flex-start", gap: "10px",
        padding: "9px 0", borderBottom: "1px solid #F4F6FB",
        cursor: "pointer",
        transform: pressed ? "scale(0.98)" : "scale(1)",
        transition: "transform 0.12s",
      }}
    >
      <div style={{
        width: "20px", height: "20px", minWidth: "20px", borderRadius: "6px",
        border: task.done ? "none" : "1.5px solid #C7D0E8",
        background: task.done ? "linear-gradient(135deg, #4F5BD5, #3A0CA3)" : "white",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
        marginTop: "1px",
        boxShadow: task.done ? "0 2px 8px rgba(79,91,213,0.35)" : "none",
      }}>
        {task.done && <SvgIcon name="check" size={11} color="white" />}
      </div>
      <span style={{
        fontSize: "12.5px",
        color: task.done ? "#B0BCDA" : "#2D3A54",
        textDecoration: task.done ? "line-through" : "none",
        flex: 1, lineHeight: 1.5,
        transition: "color 0.2s",
      }}>
        {task.urgent && !task.done && (
          <span className="mf-pulse" style={{
            display: "inline-block", width: "6px", height: "6px", borderRadius: "50%",
            background: "#EF4444", marginRight: "7px", verticalAlign: "middle",
          }} />
        )}
        {task.text}
      </span>
    </div>
  );
}

// ─── Pipeline config ─────────────────────────────────────────────────────────
const PIPELINE_STAGES = [
  { status: "new_application",        stage: "新規応募",   phase: "entry" },
  { status: "screening",              stage: "書類確認中", phase: "entry" },
  { status: "interview_scheduled",    stage: "面談予定",   phase: "entry" },
  { status: "interview_completed",    stage: "面談済み",   phase: "mid"   },
  { status: "recommended_to_facility",stage: "施設紹介中", phase: "mid"   },
  { status: "facility_interview",     stage: "施設面接中", phase: "mid"   },
  { status: "offer",                  stage: "内定",       phase: "offer" },
  { status: "offer_accepted",         stage: "内定承諾",   phase: "offer" },
  { status: "pre_onboarding",         stage: "入職準備中", phase: "hired" },
  { status: "joined",                 stage: "入職済み",   phase: "hired" },
  { status: "retention_support",      stage: "定着支援中", phase: "hired" },
];

const INITIAL_TASKS: Task[] = [
  { id: 1, text: "グエン・ティ・フオン の面接日程調整",           done: false, urgent: false },
  { id: 2, text: "タン・ティ・マイ・リン 緊急面談実施",           done: false, urgent: true  },
  { id: 3, text: "ウィクラマシンハ 定着面談（3か月）",           done: false, urgent: false },
  { id: 4, text: "ライ・バハドゥール 入職書類確認",               done: false, urgent: false },
  { id: 5, text: "港の郷 への候補者紹介状送付",                   done: true,  urgent: false },
  { id: 6, text: "スティ・ワヒユ の推薦文作成",                   done: false, urgent: false },
];

// ─── Page ────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const total    = mockCandidates.length;
  const intSched = mockCandidates.filter(c => c.status === "interview_scheduled").length;
  const facIntro = mockCandidates.filter(c => c.status === "recommended_to_facility" || c.status === "facility_interview").length;
  const offers   = mockCandidates.filter(c => c.status === "offer" || c.status === "offer_accepted").length;
  const joined   = mockCandidates.filter(c => c.status === "joined").length;
  const retention= mockCandidates.filter(c => c.status === "retention_support").length;
  const highRisk = mockCandidates.filter(c => c.retentionRisk === "high" || c.retentionRisk === "critical").length;
  const weekly   = INITIAL_TASKS.filter(t => !t.done).length;

  const statValues: Record<string, number> = {
    registered: total, interviews: intSched, facilityIntro: facIntro,
    offers, employed: joined, retentionSupport: retention,
    highRisk, weeklyActions: weekly,
  };

  const riskCounts = {
    low:       mockCandidates.filter(c => c.retentionRisk === "low").length,
    medium:    mockCandidates.filter(c => c.retentionRisk === "medium").length,
    high:      mockCandidates.filter(c => c.retentionRisk === "high").length,
    critical:  mockCandidates.filter(c => c.retentionRisk === "critical").length,
  };
  const riskTotal = Object.values(riskCounts).reduce((a, b) => a + b, 0);

  const pipeline = PIPELINE_STAGES.map(s => ({
    ...s,
    count: mockCandidates.filter(c => c.status === s.status).length,
  }));
  const maxCount = Math.max(...pipeline.map(p => p.count), 1);

  const doneCount = tasks.filter(t => t.done).length;
  const toggleTask = (id: number) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const RISK_ROWS = [
    { label: "低リスク", count: riskCounts.low,      color: "#15803D", dot: "#22C55E", bg: "#F0FDF4", border: "#BBF7D0" },
    { label: "中リスク", count: riskCounts.medium,   color: "#B45309", dot: "#F59E0B", bg: "#FFFBEB", border: "#FDE68A" },
    { label: "高リスク", count: riskCounts.high,     color: "#C2410C", dot: "#F97316", bg: "#FFF7ED", border: "#FED7AA" },
    { label: "緊急",     count: riskCounts.critical, color: "#991B1B", dot: "#EF4444", bg: "#FEF2F2", border: "#FECACA" },
  ];

  return (
    <div style={{ maxWidth: "1400px" }}>
      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "14px", marginBottom: "18px" }}>
        {STAT_CONF.map((conf, i) => (
          <StatCard key={conf.key} conf={conf} value={statValues[conf.key] ?? 0} idx={i} />
        ))}
      </div>

      {/* Pipeline + Risk + Tasks */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px 252px", gap: "14px" }}>
        {/* Pipeline */}
        <div style={{ background: "white", borderRadius: "14px", padding: "20px 22px", border: "1px solid #EDF0F9", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36" }}>採用パイプライン</h2>
            <span style={{ fontSize: "12px", color: "#7C8DB5", background: "#F4F6FB", padding: "3px 10px", borderRadius: "20px" }}>合計 {total}名</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
            {pipeline.map((item, i) => (
              <PipelineBar key={item.status} stage={item.stage} count={item.count} phase={item.phase} idx={i} maxCount={maxCount} />
            ))}
          </div>
        </div>

        {/* Risk overview */}
        <div style={{ background: "white", borderRadius: "14px", padding: "20px", border: "1px solid #EDF0F9", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36", marginBottom: "14px" }}>定着リスク概要</h2>
          {RISK_ROWS.map((r, i) => (
            <RiskRow key={r.label} {...r} total={riskTotal} idx={i} />
          ))}
          <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px solid #F4F6FB", fontSize: "12px", color: "#B0BCDA" }}>
            合計 {riskTotal} 名の定着状況を管理中
          </div>
        </div>

        {/* Weekly tasks */}
        <div style={{ background: "white", borderRadius: "14px", padding: "20px 18px", border: "1px solid #EDF0F9", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
            <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36" }}>今週のアクション</h2>
            <span style={{ fontSize: "12px", fontWeight: 700, color: doneCount === tasks.length ? "#10B981" : "#4F5BD5" }}>
              {doneCount}/{tasks.length} 完了
            </span>
          </div>
          <div style={{ height: "5px", background: "#F4F6FB", borderRadius: "4px", marginBottom: "14px", overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: "4px",
              background: doneCount === tasks.length
                ? "linear-gradient(90deg, #10B981, #34D399)"
                : "linear-gradient(90deg, #4F5BD5, #818CF8)",
              width: `${(doneCount / tasks.length) * 100}%`,
              transition: "width 0.4s cubic-bezier(0.22,1,0.36,1)",
            }} />
          </div>
          {tasks.map(t => <WeeklyTask key={t.id} task={t} onToggle={toggleTask} />)}
        </div>
      </div>
    </div>
  );
}
