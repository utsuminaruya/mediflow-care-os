"use client";

import { useState } from "react";
import { Sparkles, Copy, Check, RefreshCw } from "lucide-react";
import { mockCandidates, mockFacilities } from "@/lib/mock-data";
import { JAPANESE_LEVEL_LABELS } from "@/types/candidate";
import { cn } from "@/lib/utils";

const RECOMMENDATION_SAMPLES: Record<string, string> = {
  default: `【推薦文】

{candidate_name}様のご推薦

拝啓、時下ますますご清栄のこととお喜び申し上げます。

この度は、{facility_name}様に、介護職員候補者として{candidate_name}様をご推薦申し上げます。

{candidate_name}様は{nationality}ご出身で、日本語能力試験{japanese_level}を取得されており、日常会話に支障のない日本語力をお持ちです。介護の現場では{experience_years}年の実務経験を積まれており、高い専門性と現場適応力を身に付けていらっしゃいます。

【強み・特徴】
{strengths}

【保有資格】
{qualifications}

弊社が実施した面談を通じて、{candidate_name}様の誠実で責任感のあるお人柄を確認しております。利用者様への配慮や、チームワークを大切にされる姿勢は、貴施設の即戦力として大きく貢献できると確信しております。

ぜひ一度、面接の機会をいただけますと幸いです。詳細については、担当の{staff_name}までお問い合わせください。

敬具`,
  formal: `【推薦書】

令和{year}年{month}月{day}日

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
  const [facilityId, setFacilityId] = useState("");
  const [tone, setTone] = useState<"formal" | "friendly">("formal");
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editableText, setEditableText] = useState("");

  const selectedCandidate = mockCandidates.find((c) => c.id === candidateId);
  const selectedFacility = mockFacilities.find((f) => f.id === facilityId);

  const handleGenerate = () => {
    if (!candidateId) return;
    setGenerating(true);

    setTimeout(() => {
      const candidate = mockCandidates.find((c) => c.id === candidateId);
      const facility = mockFacilities.find((f) => f.id === facilityId);

      const template = tone === "formal" ? RECOMMENDATION_SAMPLES.formal : RECOMMENDATION_SAMPLES.default;

      const now = new Date();
      const text = template
        .replace(/{candidate_name}/g, candidate?.fullName || "候補者名")
        .replace(/{facility_name}/g, facility?.facilityName || "施設名")
        .replace(/{nationality}/g, candidate?.nationality || "")
        .replace(/{japanese_level}/g, candidate ? JAPANESE_LEVEL_LABELS[candidate.japaneseLevel] : "")
        .replace(/{experience_years}/g, candidate?.careExperienceYears.toString() || "0")
        .replace(/{qualifications}/g, candidate?.qualifications.join("・") || "なし")
        .replace(/{strengths}/g, candidate?.strengths.map((s) => `・${s}`).join("\n") || "")
        .replace(/{strengths_summary}/g, candidate?.strengths.slice(0, 2).join("、") || "")
        .replace(/{highlight}/g, candidate?.strengths[0] || "高い専門性")
        .replace(/{residence_status}/g, candidate?.residenceStatus || "")
        .replace(/{age}/g, candidate?.age.toString() || "")
        .replace(/{staff_name}/g, candidate?.assignedStaff || "田中 美咲")
        .replace(/{contact_person}/g, facility?.contactPerson || "ご担当者")
        .replace(/{year}/g, now.getFullYear().toString())
        .replace(/{month}/g, (now.getMonth() + 1).toString())
        .replace(/{day}/g, now.getDate().toString());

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
    <div className="space-y-5 max-w-5xl">
      <div className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-lg font-bold">AI推薦文生成</h2>
        </div>
        <p className="text-blue-100 text-sm">候補者情報・施設情報をもとに、最適な推薦文を自動生成します。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Settings Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">生成設定</h3>

            {/* Candidate Select */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                候補者を選択 <span className="text-red-500">*</span>
              </label>
              <select
                value={candidateId}
                onChange={(e) => { setCandidateId(e.target.value); setGenerated(false); }}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">候補者を選んでください</option>
                {mockCandidates
                  .filter((c) => c.status !== "closed")
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.fullName}（{c.nationality}・{JAPANESE_LEVEL_LABELS[c.japaneseLevel]}）
                    </option>
                  ))}
              </select>
            </div>

            {/* Facility Select */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                推薦先施設（任意）
              </label>
              <select
                value={facilityId}
                onChange={(e) => { setFacilityId(e.target.value); setGenerated(false); }}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">施設を選んでください（任意）</option>
                {mockFacilities.map((f) => (
                  <option key={f.id} value={f.id}>{f.facilityName}</option>
                ))}
              </select>
            </div>

            {/* Tone */}
            <div className="mb-5">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">文体</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setTone("formal")}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-sm font-medium border transition-colors",
                    tone === "formal" ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  )}
                >
                  丁寧・フォーマル
                </button>
                <button
                  onClick={() => setTone("friendly")}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-sm font-medium border transition-colors",
                    tone === "friendly" ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  )}
                >
                  わかりやすい
                </button>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!candidateId || generating}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-colors",
                candidateId && !generating
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              )}
            >
              {generating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  生成中...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  推薦文を生成する
                </>
              )}
            </button>
          </div>

          {/* Candidate Preview */}
          {selectedCandidate && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">候補者情報プレビュー</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">氏名</span>
                  <span className="text-xs font-medium text-slate-800">{selectedCandidate.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">国籍</span>
                  <span className="text-xs text-slate-700">{selectedCandidate.nationality}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">日本語</span>
                  <span className="text-xs font-bold text-blue-700">{JAPANESE_LEVEL_LABELS[selectedCandidate.japaneseLevel]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">在留資格</span>
                  <span className="text-xs text-slate-700">{selectedCandidate.residenceStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">介護経験</span>
                  <span className="text-xs text-slate-700">{selectedCandidate.careExperienceYears}年</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500">強み</span>
                  <ul className="mt-1 space-y-0.5">
                    {selectedCandidate.strengths.map((s, i) => (
                      <li key={i} className="text-xs text-slate-700 flex gap-1">
                        <span className="text-blue-500">・</span>{s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Generated Text */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900">生成された推薦文</h3>
              {generated && (
                <div className="flex gap-2">
                  <button
                    onClick={handleGenerate}
                    className="flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    再生成
                  </button>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "コピー完了" : "コピー"}
                  </button>
                </div>
              )}
            </div>

            {generating ? (
              <div className="flex flex-col items-center justify-center h-80 gap-3">
                <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                <p className="text-sm text-slate-500">AIが推薦文を生成しています...</p>
              </div>
            ) : generated ? (
              <div>
                <textarea
                  value={editableText}
                  onChange={(e) => setEditableText(e.target.value)}
                  className="w-full h-96 text-sm text-slate-700 leading-relaxed resize-none outline-none border border-slate-200 rounded-lg p-4 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-slate-400 mt-2">直接編集してカスタマイズできます</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-80 gap-3 border-2 border-dashed border-slate-200 rounded-lg">
                <Sparkles className="w-10 h-10 text-slate-200" />
                <div className="text-center">
                  <p className="text-sm text-slate-500">候補者を選択して</p>
                  <p className="text-sm text-slate-500">「推薦文を生成する」を押してください</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
