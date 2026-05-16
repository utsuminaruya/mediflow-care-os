import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Users,
  CheckCircle,
  XCircle,
  Building2,
} from "lucide-react";
import { mockFacilities } from "@/lib/mock-data";
import {
  FACILITY_TYPE_LABELS,
  HIRING_INTENT_LABELS,
  type HiringIntent,
} from "@/types/facility";
import { cn, formatDate, formatSalary } from "@/lib/utils";

const INTENT_BADGE: Record<HiringIntent, string> = {
  high: "bg-green-100 text-green-700",
  medium: "bg-blue-100 text-blue-700",
  low: "bg-amber-100 text-amber-700",
  paused: "bg-slate-100 text-slate-600",
};

export default function FacilityDetailPage({ params }: { params: { id: string } }) {
  const facility = mockFacilities.find((f) => f.id === params.id);
  if (!facility) notFound();

  return (
    <div className="max-w-5xl space-y-5">
      <div className="flex items-center gap-4">
        <Link href="/facilities" className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-4 h-4" />
          施設一覧
        </Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{facility.facilityName}</h1>
              <p className="text-sm text-slate-500">{facility.corporationName}</p>
              <p className="text-sm text-slate-500">{FACILITY_TYPE_LABELS[facility.facilityType]}</p>
            </div>
          </div>
          <span className={cn("text-sm font-medium px-3 py-1.5 rounded-full", INTENT_BADGE[facility.hiringIntent])}>
            採用意欲: {HIRING_INTENT_LABELS[facility.hiringIntent]}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="space-y-5">
          {/* Contact */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">連絡先</h2>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <span>{facility.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                {facility.phone}
              </div>
              {facility.email && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400" />
                  {facility.email}
                </div>
              )}
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-500">担当者</p>
                <p className="text-sm font-medium text-slate-800">{facility.contactPerson}</p>
                {facility.contactRole && <p className="text-xs text-slate-500">{facility.contactRole}</p>}
              </div>
            </div>
          </div>

          {/* Hiring Info */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">採用情報</h2>
            <div className="space-y-2">
              <div>
                <p className="text-xs text-slate-500 mb-1">募集職種</p>
                <div className="flex flex-wrap gap-1">
                  {facility.openPositions.map((p, i) => (
                    <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{p}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">雇用形態</p>
                <div className="flex flex-wrap gap-1">
                  {facility.employmentTypes.map((e, i) => (
                    <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{e}</span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">必要日本語</span>
                <span className="text-sm font-bold text-blue-700">{facility.requiredJapaneseLevel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">外国人スタッフ数</span>
                <span className="text-xs font-medium text-slate-700">{facility.foreignStaffCount}名</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">外国人採用実績</span>
                <span className={`text-xs font-medium ${facility.hasForeignHiringExperience ? "text-green-600" : "text-slate-500"}`}>
                  {facility.hasForeignHiringExperience ? "あり" : "なし"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">現在の紹介数</span>
                <span className="text-xs font-medium text-slate-700">{facility.currentIntroductionsCount}件</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          {/* Salary */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">給与・待遇</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">基本給</p>
                <p className="text-sm font-medium text-slate-800">
                  {facility.baseSalaryMin && facility.baseSalaryMax
                    ? `${facility.baseSalaryMin.toLocaleString()}円 〜 ${facility.baseSalaryMax.toLocaleString()}円`
                    : "要相談"}
                </p>
              </div>
              {facility.estimatedAnnualIncomeMin && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">想定年収</p>
                  <p className="text-sm font-medium text-slate-800">
                    {formatSalary(facility.estimatedAnnualIncomeMin)} 〜 {facility.estimatedAnnualIncomeMax ? formatSalary(facility.estimatedAnnualIncomeMax) : ""}
                  </p>
                </div>
              )}
              {facility.nightShiftAvailable && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">夜勤手当</p>
                  <p className="text-sm font-medium text-slate-800">
                    {facility.nightShiftAllowance ? `${facility.nightShiftAllowance.toLocaleString()}円/回` : "あり"}
                  </p>
                </div>
              )}
              {facility.bonusInfo && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">賞与</p>
                  <p className="text-sm font-medium text-slate-800">{facility.bonusInfo}</p>
                </div>
              )}
            </div>
          </div>

          {/* Support System */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">サポート体制</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "寮・社宅", value: facility.hasDormitory },
                { label: "通勤支援", value: facility.commutingSupport },
                { label: "食事支援", value: facility.mealSupport },
                { label: "夜勤あり", value: facility.nightShiftAvailable },
                { label: "通訳サポート", value: facility.interpreterSupport },
                { label: "生活支援", value: facility.lifeSupport },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  {item.value ? (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-slate-300 flex-shrink-0" />
                  )}
                  <span className={`text-sm ${item.value ? "text-slate-700" : "text-slate-400"}`}>{item.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500 mb-1">教育・研修制度</p>
              <p className="text-sm text-slate-700">{facility.educationSystem}</p>
            </div>
          </div>

          {/* Acceptable Nationalities & Statuses */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">受け入れ条件</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 mb-2">受け入れ可能国籍</p>
                <div className="flex flex-wrap gap-2">
                  {facility.acceptedNationalities.map((n, i) => (
                    <span key={i} className="text-xs bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-full">{n}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-2">受け入れ可能在留資格</p>
                <div className="flex flex-wrap gap-2">
                  {facility.acceptableResidenceStatuses.map((s, i) => (
                    <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
              {facility.requiredQualifications.length > 0 && (
                <div>
                  <p className="text-xs text-slate-500 mb-2">必要資格</p>
                  <div className="flex flex-wrap gap-2">
                    {facility.requiredQualifications.map((q, i) => (
                      <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">{q}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Contact History */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">連絡履歴</h2>
            <div className="grid grid-cols-2 gap-3">
              {facility.lastContactDate && (
                <div>
                  <p className="text-xs text-slate-500">前回連絡日</p>
                  <p className="text-sm font-medium text-slate-700">{formatDate(facility.lastContactDate)}</p>
                </div>
              )}
              {facility.nextContactDate && (
                <div>
                  <p className="text-xs text-slate-500">次回連絡予定</p>
                  <p className="text-sm font-medium text-blue-700">{formatDate(facility.nextContactDate)}</p>
                </div>
              )}
            </div>
            {facility.notes && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-1">備考</p>
                <p className="text-sm text-slate-600 leading-relaxed">{facility.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
