"use client";

import { useState, useMemo } from "react";
import { mockFacilities } from "@/lib/mock-data";
import { FACILITY_TYPE_LABELS, HIRING_INTENT_LABELS, type HiringIntent } from "@/types/facility";

const INTENT_CONF: Record<HiringIntent, { bg: string; color: string; border: string }> = {
  high:   { bg: "#F0FDF4", color: "#15803D", border: "#BBF7D0" },
  medium: { bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" },
  low:    { bg: "#F9FAFB", color: "#6B7280", border: "#E5E7EB" },
  paused: { bg: "#F3F4F6", color: "#6B7280", border: "#D1D5DB" },
};

const SEARCH_PATH = "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z";
const CHEVRON_D   = "M19 9l-7 7-7-7";
const CHEVRON_R   = "M9 5l7 7-7 7";
const USERS_PATH  = "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z";

const COL = "2.8fr 140px 74px 88px 100px 74px 76px 52px 28px";

export default function FacilitiesPage() {
  const [search, setSearch]         = useState("");
  const [prefF, setPrefF]           = useState("全都道府県");
  const [intentF, setIntentF]       = useState("全採用意欲");
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [focused, setFocused]       = useState(false);

  const prefectures = useMemo(() => ["全都道府県", ...Array.from(new Set(mockFacilities.map(f => f.prefecture)))], []);
  const intentOptions = ["全採用意欲", ...Object.values(HIRING_INTENT_LABELS)];
  const INTENT_LABEL_TO_KEY: Record<string, string> = Object.fromEntries(
    Object.entries(HIRING_INTENT_LABELS).map(([k, v]) => [v, k])
  );

  const filtered = useMemo(() => mockFacilities.filter(f => {
    const q = search.toLowerCase();
    const ms = !q || f.facilityName.includes(search) || f.corporationName.includes(search) || f.contactPerson.includes(search);
    const mp = prefF   === "全都道府県" || f.prefecture   === prefF;
    const mi = intentF === "全採用意欲" || f.hiringIntent === INTENT_LABEL_TO_KEY[intentF];
    return ms && mp && mi;
  }), [search, prefF, intentF]);

  return (
    <div style={{ maxWidth: "1400px" }}>
      {/* Top bar */}
      <div style={{ marginBottom: "14px" }}>
        <span style={{ fontSize: "13px", color: "#7C8DB5" }}>{filtered.length} 施設</span>
      </div>

      {/* Filter bar */}
      <div style={{ background: "white", borderRadius: "12px", padding: "12px 14px", border: "1px solid #EDF0F9", marginBottom: "12px", display: "flex", gap: "10px", alignItems: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.03)" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <div style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", opacity: focused ? 0.8 : 0.4 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4F5BD5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={SEARCH_PATH} /></svg>
          </div>
          <input
            type="text" placeholder="施設名・法人名・担当者で検索..." value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={e => { setFocused(true); (e.target as HTMLInputElement).style.borderColor = "#4F5BD5"; (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(79,91,213,0.12)"; }}
            onBlur={e => { setFocused(false); (e.target as HTMLInputElement).style.borderColor = "#E8ECF5"; (e.target as HTMLInputElement).style.boxShadow = "none"; }}
            style={{ width: "100%", height: "40px", paddingLeft: "38px", paddingRight: "12px", border: "1px solid #E8ECF5", borderRadius: "9px", fontSize: "13.5px", color: "#1A1F36", background: "white", outline: "none", fontFamily: "inherit", transition: "border-color 0.15s, box-shadow 0.15s" }}
          />
        </div>
        {[{ value: prefF, set: setPrefF, opts: prefectures }, { value: intentF, set: setIntentF, opts: intentOptions }].map((sel, i) => (
          <div key={i} style={{ position: "relative", flexShrink: 0 }}>
            <select value={sel.value} onChange={e => sel.set(e.target.value)} style={{ height: "40px", padding: "0 32px 0 12px", border: "1px solid #E8ECF5", borderRadius: "9px", fontSize: "13px", color: "#4A5568", background: "white", outline: "none", cursor: "pointer", fontFamily: "inherit", appearance: "none" }}>
              {sel.opts.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CAABB" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CHEVRON_D} /></svg>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: COL, padding: "10px 20px", background: "#F8FAFF", borderBottom: "1px solid #EDF0F9", gap: "8px" }}>
          {["施設名", "種別", "所在地", "担当者", "外国人スタッフ", "必要日本語", "採用意欲", "紹介数", ""].map((h, i) => (
            <span key={i} style={{ fontSize: "11.5px", fontWeight: 600, color: "#8B97B8", letterSpacing: "0.03em" }}>{h}</span>
          ))}
        </div>

        {filtered.map((f, idx) => {
          const ic  = INTENT_CONF[f.hiringIntent] || INTENT_CONF.medium;
          const hov = hoveredRow === f.id;
          return (
            <div
              key={f.id}
              onMouseEnter={() => setHoveredRow(f.id)}
              onMouseLeave={() => setHoveredRow(null)}
              style={{
                display: "grid", gridTemplateColumns: COL, padding: "13px 20px",
                borderBottom: idx < filtered.length - 1 ? "1px solid #F4F6FB" : "none",
                background: hov ? "#F8FAFF" : "white",
                borderLeft: `3px solid ${hov ? "#4F5BD5" : "transparent"}`,
                cursor: "pointer", transition: "all 0.15s ease", alignItems: "center", gap: "8px",
                animation: `mfSlideUp 0.3s ease ${idx * 40}ms both`,
              }}
            >
              <div>
                <div style={{ fontSize: "13.5px", fontWeight: 600, color: "#1A1F36", lineHeight: 1.3 }}>{f.facilityName}</div>
                <div style={{ fontSize: "11px", color: "#B0BCDA", marginTop: "2px" }}>{f.corporationName}</div>
              </div>
              <span style={{ fontSize: "11.5px", color: "#6B7A99" }}>{FACILITY_TYPE_LABELS[f.facilityType]}</span>
              <span style={{ fontSize: "13px", color: "#4A5568" }}>{f.prefecture}</span>
              <span style={{ fontSize: "12.5px", color: "#4A5568" }}>{f.contactPerson}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#4A5568" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#B0BCDA" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={USERS_PATH} /></svg>
                {f.foreignStaffCount}名
              </div>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#1A1F36", background: "#F4F6FB", padding: "2px 8px", borderRadius: "6px", display: "inline-block", textAlign: "center" }}>
                {f.requiredJapaneseLevel}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: ic.bg, color: ic.color, border: `1px solid ${ic.border}` }}>
                {HIRING_INTENT_LABELS[f.hiringIntent]}
              </span>
              <span style={{ fontSize: "13px", color: "#4A5568" }}>{f.currentIntroductionsCount}件</span>
              <div style={{ color: "#B0BCDA" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CHEVRON_R} /></svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
