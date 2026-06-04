"use client";

import { useState } from "react";
import { mockCandidates, mockFacilities } from "@/lib/mock-data";
import { JAPANESE_LEVEL_LABELS } from "@/types/candidate";

const SPARKLE_PATH = "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z";
const COPY_PATH    = "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z";
const CHECK_PATH   = "M5 13l4 4L19 7";
const REFRESH_PATH = "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15";
const CHEVRON_D    = "M19 9l-7 7-7-7";

const SAMPLES: Record<string, string> = {
  default: `【推薦文】

{candidate_name}様のご推薦

拝啓、時下ますますご清栄のこととお喜び申し上げます。

この度は、{facility_name}様に、介護職員候補者として{candidate_name}様をご推薦申し上げます。

{candidate_name}様は{nationality}ご出身で、日本語能力試験{japanese_level}を取得されており、日常会話に支障のない日本語力をお持ちです。介護の現場では{experience_years}年の実務経験を積まれており、高い専門性と現場適応力を身に付けていらっしゃいます。

【強み・特徴】
{strengths}

【保有資格】
{qualifications}

弊社が実施した面談を通じて、{candidate_name}様の誠実で責任感のあるお人柄を確認しております。貴施設の即戦力として大きく貢献できると確信しております。

ぜひ一度、面接の機会をいただけますと幸いです。

敬具`,
  formal: `【推薦書】

{facility_name}
{contact_person}様

Mediflow株式会社
コーディネーター {staff_name}

拝啓 貴施設におかれましては、ますますご発展のこととお慶び申し上げます。

さて、この度は外国籍介護人材として、{candidate_name}様をご推薦する機会をいただき、誠にありがとうございます。

{candidate_name}様のプロフィール
・国籍：{nationality}
・年齢：{age}歳
・日本語レベル：{japanese_level}
・在留資格：{residence_status}
・介護経験：{experience_years}年

本候補者は、{strengths_summary}という特性を有しており、貴施設での活躍が期待できる方材です。特に{highlight}という点において、現場での即戦力としてご期待に応えられると確信しております。

以上、よろしくご検討くださいますようお願い申し上げます。

敬具`,
};

export default function AIRecommendationPage() {
  const [candidateId, setCandidateId] = useState("");
  const [facilityId, setFacilityId]   = useState("");
  const [tone, setTone]               = useState<"formal" | "friendly">("formal");
  const [generated, setGenerated]     = useState(false);
  const [generating, setGenerating]   = useState(false);
  const [copied, setCopied]           = useState(false);
  const [editableText, setEditableText] = useState("");

  const candidate = mockCandidates.find(c => c.id === candidateId);
  const facility  = mockFacilities.find(f => f.id === facilityId);

  const handleGenerate = () => {
    if (!candidateId) return;
    setGenerating(true);
    setTimeout(() => {
      const tmpl = tone === "formal" ? SAMPLES.formal : SAMPLES.default;
      const now = new Date();
      const text = tmpl
        .replace(/{candidate_name}/g, candidate?.fullName || "候補者名")
        .replace(/{facility_name}/g, facility?.facilityName || "施設名")
        .replace(/{nationality}/g, candidate?.nationality || "")
        .replace(/{japanese_level}/g, candidate ? JAPANESE_LEVEL_LABELS[candidate.japaneseLevel] : "")
        .replace(/{experience_years}/g, candidate?.careExperienceYears.toString() || "0")
        .replace(/{qualifications}/g, candidate?.qualifications.join("・") || "なし")
        .replace(/{strengths}/g, candidate?.strengths.map(s => `・${s}`).join("\n") || "")
        .replace(/{strengths_summary}/g, candidate?.strengths.slice(0, 2).join("、") || "")
        .replace(/{highlight}/g, candidate?.strengths[0] || "高い専門性")
        .replace(/{residence_status}/g, candidate?.residenceStatus || "")
        .replace(/{age}/g, candidate?.age.toString() || "")
        .replace(/{staff_name}/g, candidate?.assignedStaff || "田中 美咲")
        .replace(/{contact_person}/g, facility?.contactPerson || "ご担当者");
      setEditableText(text);
      setGenerating(false);
      setGenerated(true);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editableText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ maxWidth: "1100px" }}>
      {/* Hero banner */}
      <div style={{
        background: "linear-gradient(135deg, #4F5BD5 0%, #3A0CA3 100%)",
        borderRadius: "14px", padding: "22px 26px", marginBottom: "18px",
        boxShadow: "0 8px 28px rgba(79,91,213,0.35)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={SPARKLE_PATH} /></svg>
          <span style={{ fontSize: "18px", fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>AI推薦文生成</span>
        </div>
        <p style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>
          候補者情報・施設情報をもとに、最適な推薦文を自動生成します。
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "14px", alignItems: "start" }}>
        {/* Settings panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36", marginBottom: "16px" }}>生成設定</h3>

            {/* Candidate */}
            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#7C8DB5", marginBottom: "6px", letterSpacing: "0.02em" }}>
                候補者 <span style={{ color: "#EF4444" }}>*</span>
              </label>
              <div style={{ position: "relative" }}>
                <select
                  value={candidateId}
                  onChange={e => { setCandidateId(e.target.value); setGenerated(false); }}
                  style={{ width: "100%", height: "40px", padding: "0 32px 0 12px", border: "1px solid #E8ECF5", borderRadius: "9px", fontSize: "13px", color: "#1A1F36", background: "white", outline: "none", cursor: "pointer", fontFamily: "inherit", appearance: "none" }}
                >
                  <option value="">候補者を選んでください</option>
                  {mockCandidates.filter(c => c.status !== "closed").map(c => (
                    <option key={c.id} value={c.id}>{c.fullName}（{c.nationality}・{JAPANESE_LEVEL_LABELS[c.japaneseLevel]}）</option>
                  ))}
                </select>
                <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CAABB" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CHEVRON_D} /></svg>
                </div>
              </div>
            </div>

            {/* Facility */}
            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#7C8DB5", marginBottom: "6px", letterSpacing: "0.02em" }}>推薦先施設（任意）</label>
              <div style={{ position: "relative" }}>
                <select
                  value={facilityId}
                  onChange={e => { setFacilityId(e.target.value); setGenerated(false); }}
                  style={{ width: "100%", height: "40px", padding: "0 32px 0 12px", border: "1px solid #E8ECF5", borderRadius: "9px", fontSize: "13px", color: "#1A1F36", background: "white", outline: "none", cursor: "pointer", fontFamily: "inherit", appearance: "none" }}
                >
                  <option value="">施設を選んでください（任意）</option>
                  {mockFacilities.map(f => <option key={f.id} value={f.id}>{f.facilityName}</option>)}
                </select>
                <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CAABB" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={CHEVRON_D} /></svg>
                </div>
              </div>
            </div>

            {/* Tone */}
            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#7C8DB5", marginBottom: "6px" }}>文体</label>
              <div style={{ display: "flex", border: "1px solid #EDF0F9", borderRadius: "9px", overflow: "hidden" }}>
                {([["formal", "丁寧・フォーマル"], ["friendly", "わかりやすい"]] as ["formal" | "friendly", string][]).map(([t, label]) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    style={{
                      flex: 1, padding: "8px", border: "none", cursor: "pointer", fontFamily: "inherit",
                      fontSize: "12.5px", fontWeight: 500,
                      background: tone === t ? "#4F5BD5" : "white",
                      color: tone === t ? "white" : "#7C8DB5",
                      borderRight: t === "formal" ? "1px solid #EDF0F9" : "none",
                      transition: "all 0.15s",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!candidateId || generating}
              style={{
                width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                padding: "11px", border: "none", borderRadius: "9px",
                background: candidateId && !generating ? "linear-gradient(135deg, #4F5BD5, #3A0CA3)" : "#EDF0F9",
                color: candidateId && !generating ? "white" : "#B0BCDA",
                fontSize: "13.5px", fontWeight: 600, cursor: candidateId && !generating ? "pointer" : "not-allowed",
                fontFamily: "inherit",
                boxShadow: candidateId && !generating ? "0 4px 14px rgba(79,91,213,0.35)" : "none",
                transition: "all 0.2s",
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={generating ? "1.5" : "1.75"} strokeLinecap="round" strokeLinejoin="round"
                style={generating ? { animation: "spin 1s linear infinite" } : {}}>
                <path d={generating ? REFRESH_PATH : SPARKLE_PATH} />
              </svg>
              {generating ? "生成中..." : "推薦文を生成する"}
            </button>
          </div>

          {/* Candidate preview */}
          {candidate && (
            <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", padding: "18px 20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", animation: "mfSlideUp 0.3s ease both" }}>
              <div style={{ fontSize: "11px", fontWeight: 600, color: "#8B97B8", letterSpacing: "0.03em", textTransform: "uppercase", marginBottom: "12px" }}>候補者情報プレビュー</div>
              {[
                ["氏名", candidate.fullName],
                ["国籍", candidate.nationality],
                ["日本語", JAPANESE_LEVEL_LABELS[candidate.japaneseLevel]],
                ["在留資格", candidate.residenceStatus],
                ["介護経験", `${candidate.careExperienceYears}年`],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: "7px" }}>
                  <span style={{ fontSize: "12px", color: "#B0BCDA" }}>{label}</span>
                  <span style={{ fontSize: "12.5px", fontWeight: 600, color: label === "日本語" ? "#4F5BD5" : "#1A1F36" }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px solid #F4F6FB" }}>
                <div style={{ fontSize: "11px", color: "#B0BCDA", marginBottom: "5px" }}>強み</div>
                {candidate.strengths.map((s, i) => (
                  <div key={i} style={{ fontSize: "12px", color: "#4A5568", display: "flex", gap: "6px", marginBottom: "3px" }}>
                    <span style={{ color: "#4F5BD5" }}>・</span>{s}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Output panel */}
        <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36" }}>生成された推薦文</h3>
            {generated && (
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={handleGenerate}
                  style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", background: "white", border: "1px solid #EDF0F9", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit", fontSize: "12.5px", color: "#6B7A99" }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={REFRESH_PATH} /></svg>
                  再生成
                </button>
                <button
                  onClick={handleCopy}
                  style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", background: "white", border: "1px solid #EDF0F9", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit", fontSize: "12.5px", color: copied ? "#059669" : "#6B7A99" }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={copied ? CHECK_PATH : COPY_PATH} /></svg>
                  {copied ? "コピー完了" : "コピー"}
                </button>
              </div>
            )}
          </div>

          {generating ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "380px", gap: "14px" }}>
              <div style={{ width: "40px", height: "40px", border: "3px solid #EEF2FF", borderTopColor: "#4F5BD5", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              <p style={{ fontSize: "13.5px", color: "#8B97B8" }}>AIが推薦文を生成しています...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : generated ? (
            <div>
              <textarea
                value={editableText}
                onChange={e => setEditableText(e.target.value)}
                style={{ width: "100%", minHeight: "420px", fontSize: "13.5px", color: "#4A5568", lineHeight: 1.7, resize: "vertical", outline: "none", border: "1px solid #E8ECF5", borderRadius: "10px", padding: "14px", background: "#F8FAFF", fontFamily: "inherit", transition: "border-color 0.15s" }}
                onFocus={e => { (e.target as HTMLTextAreaElement).style.borderColor = "#4F5BD5"; (e.target as HTMLTextAreaElement).style.background = "white"; }}
                onBlur={e => { (e.target as HTMLTextAreaElement).style.borderColor = "#E8ECF5"; (e.target as HTMLTextAreaElement).style.background = "#F8FAFF"; }}
              />
              <p style={{ fontSize: "12px", color: "#B0BCDA", marginTop: "6px" }}>直接編集してカスタマイズできます</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "380px", gap: "12px", border: "2px dashed #EDF0F9", borderRadius: "10px" }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#D1D8E8" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"><path d={SPARKLE_PATH} /></svg>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "14px", color: "#8B97B8", fontWeight: 500, marginBottom: "4px" }}>候補者を選択して</p>
                <p style={{ fontSize: "13px", color: "#B0BCDA" }}>「推薦文を生成する」を押してください</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
