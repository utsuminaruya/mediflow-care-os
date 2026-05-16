import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle,
  FileText,
  Clock,
} from "lucide-react";
import { mockCandidates } from "@/lib/mock-data";
import {
  CANDIDATE_STATUS_LABELS,
  JAPANESE_LEVEL_LABELS,
  RETENTION_RISK_LABELS,
  type CandidateStatus,
  type RetentionRisk,
} from "@/types/candidate";
import { cn, formatDate } from "@/lib/utils";

const STATUS_BADGE: Record<CandidateStatus, string> = {
  new_application: "bg-blue-100 text-blue-700",
  screening: "bg-indigo-100 text-indigo-700",
  interview_scheduled: "bg-violet-100 text-violet-700",
  interview_completed: "bg-purple-100 text-purple-700",
  recommended_to_facility: "bg-cyan-100 text-cyan-700",
  facility_interview: "bg-sky-100 text-sky-700",
  offer: "bg-emerald-100 text-emerald-700",
  offer_accepted: "bg-green-100 text-green-700",
  pre_onboarding: "bg-teal-100 text-teal-700",
  joined: "bg-green-100 text-green-800",
  retention_support: "bg-lime-100 text-lime-700",
  closed: "bg-slate-100 text-slate-600",
};

const RISK_BADGE: Record<RetentionRisk, string> = {
  low: "bg-green-100 text-green-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

export default function CandidateDetailPage({ params }: { params: { id: string } }) {
  const candidate = mockCandidates.find((c) => c.id === params.id);
  if (!candidate) notFound();

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Back + Header */}
      <div className="flex items-center gap-4">
        <Link href="/candidates" className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-4 h-4" />
          候補者一覧
        </Link>
      </div>

      {/* Top Card */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-blue-600">{candidate.fullName[0]}</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{candidate.fullName}</h1>
              <p className="text-sm text-slate-500">{candidate.romanName}</p>
              <p className="text-sm text-slate-500">{candidate.nationality} ・ {candidate.age}歳 ・ {candidate.gender === "female" ? "女性" : candidate.gender === "male" ? "男性" : "その他"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={cn("text-sm font-medium px-3 py-1.5 rounded-full", STATUS_BADGE[candidate.status])}>
              {CANDIDATE_STATUS_LABELS[candidate.status]}
            </span>
            <span className={cn("text-sm font-medium px-3 py-1.5 rounded-full", RISK_BADGE[candidate.retentionRisk])}>
              リスク: {RETENTION_RISK_LABELS[candidate.retentionRisk]}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left column */}
        <div className="space-y-5">
          {/* Contact Info */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">連絡先情報</h2>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                {candidate.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                {candidate.email}
              </div>
              {candidate.lineId && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="text-slate-400 text-xs font-medium w-4">L</span>
                  LINE: {candidate.lineId}
                </div>
              )}
              <div className="flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                <span>{candidate.currentAddress}</span>
              </div>
            </div>
          </div>

          {/* Residence Info */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">在留資格</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">現在</span>
                <span className="text-xs font-medium text-slate-800">{candidate.residenceStatus}</span>
              </div>
              {candidate.residenceExpiryDate && (
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">有効期限</span>
                  <span className="text-xs font-medium text-slate-800">{formatDate(candidate.residenceExpiryDate)}</span>
                </div>
              )}
              {candidate.desiredResidenceStatus && (
                <div className="flex justify-between">
                  <span className="text-xs text-slate-500">希望変更先</span>
                  <span className="text-xs font-medium text-blue-700">{candidate.desiredResidenceStatus}</span>
                </div>
              )}
            </div>
          </div>

          {/* Japanese Level */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">日本語・経験</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">日本語レベル</span>
                <span className="text-sm font-bold text-blue-700">{JAPANESE_LEVEL_LABELS[candidate.japaneseLevel]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">会話力</span>
                <span className="text-xs text-slate-700">{
                  { basic: "基礎", daily: "日常会話", business: "ビジネス", fluent: "流暢", unknown: "不明" }[candidate.conversationLevel]
                }</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">介護経験</span>
                <span className="text-xs text-slate-700">{candidate.careExperienceYears}年</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">日本での経験</span>
                <span className="text-xs text-slate-700">{candidate.japanWorkExperienceYears}年</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right columns */}
        <div className="lg:col-span-2 space-y-5">
          {/* Qualifications */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">資格・認定</h2>
            <div className="flex flex-wrap gap-2">
              {candidate.qualifications.length > 0 ? candidate.qualifications.map((q, i) => (
                <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full">
                  {q}
                </span>
              )) : <p className="text-xs text-slate-400">資格情報なし</p>}
            </div>
          </div>

          {/* Strengths & Concerns */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
              <h2 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                強み
              </h2>
              <ul className="space-y-1.5">
                {candidate.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
              <h2 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                懸念点
              </h2>
              <ul className="space-y-1.5">
                {candidate.concerns.length > 0 ? candidate.concerns.map((c, i) => (
                  <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                    {c}
                  </li>
                )) : <li className="text-xs text-slate-400">懸念点なし</li>}
              </ul>
            </div>
          </div>

          {/* Risk Factors */}
          {candidate.riskFactors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <h2 className="text-sm font-semibold text-red-800 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                リスク要因
              </h2>
              <ul className="space-y-1.5">
                {candidate.riskFactors.map((r, i) => (
                  <li key={i} className="text-xs text-red-700 flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Interview Notes */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-500" />
              面談メモ
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{candidate.interviewNotes}</p>
          </div>

          {/* Next Action */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <h2 className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              次回アクション
            </h2>
            <p className="text-sm text-blue-800">{candidate.nextAction}</p>
            {candidate.nextActionDate && (
              <p className="text-xs text-blue-600 mt-1">期限: {formatDate(candidate.nextActionDate)}</p>
            )}
            <p className="text-xs text-blue-600 mt-1">担当: {candidate.assignedStaff}</p>
          </div>

          {/* Desire Info */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">希望条件</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-slate-500 mb-1">希望職種</p>
                <div className="flex flex-wrap gap-1">
                  {candidate.desiredJobTypes.map((j, i) => (
                    <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{j}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">希望都道府県</p>
                <div className="flex flex-wrap gap-1">
                  {candidate.desiredPrefectures.map((p, i) => (
                    <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{p}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500">希望給与</p>
                <p className="text-sm font-medium text-slate-700">{candidate.desiredSalary ? `${candidate.desiredSalary.toLocaleString()}円` : "不問"}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">夜勤</p>
                <p className="text-sm font-medium text-slate-700">{candidate.canWorkNightShift ? "可" : "不可"}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">寮希望</p>
                <p className="text-sm font-medium text-slate-700">{candidate.needsDormitory ? "あり" : "なし"}</p>
              </div>
              {candidate.availableFrom && (
                <div>
                  <p className="text-xs text-slate-500">入職可能日</p>
                  <p className="text-sm font-medium text-slate-700">{formatDate(candidate.availableFrom)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
