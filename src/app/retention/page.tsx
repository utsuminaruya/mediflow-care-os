"use client";

import { useState } from "react";
import { mockRetentionChecks } from "@/lib/mock-data";
import { FOLLOW_UP_TIMING_LABELS } from "@/types/retention";
import { RETENTION_RISK_LABELS, type RetentionRisk } from "@/types/candidate";
import { cn, formatDate } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Clock } from "lucide-react";

const RISK_BADGE: Record<RetentionRisk, string> = {
  low: "bg-green-100 text-green-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

const RISK_ICON: Record<RetentionRisk, React.ReactNode> = {
  low: <CheckCircle className="w-4 h-4 text-green-500" />,
  medium: <Clock className="w-4 h-4 text-amber-500" />,
  high: <AlertTriangle className="w-4 h-4 text-orange-500" />,
  critical: <AlertTriangle className="w-4 h-4 text-red-500" />,
};

export default function RetentionPage() {
  const [riskFilter, setRiskFilter] = useState("all");

  const filtered = mockRetentionChecks.filter(
    (r) => riskFilter === "all" || r.risk === riskFilter
  );

  const riskCounts = {
    low: mockRetentionChecks.filter((r) => r.risk === "low").length,
    medium: mockRetentionChecks.filter((r) => r.risk === "medium").length,
    high: mockRetentionChecks.filter((r) => r.risk === "high").length,
    critical: mockRetentionChecks.filter((r) => r.risk === "critical").length,
  };

  return (
    <div className="space-y-5">
      {/* Risk Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { key: "low", label: "低リスク", count: riskCounts.low, bg: "bg-green-50", border: "border-green-200", text: "text-green-700", dot: "bg-green-500" },
          { key: "medium", label: "中リスク", count: riskCounts.medium, bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", dot: "bg-amber-500" },
          { key: "high", label: "高リスク", count: riskCounts.high, bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", dot: "bg-orange-500" },
          { key: "critical", label: "緊急", count: riskCounts.critical, bg: "bg-red-50", border: "border-red-200", text: "text-red-700", dot: "bg-red-500" },
        ].map((r) => (
          <button
            key={r.key}
            onClick={() => setRiskFilter(riskFilter === r.key ? "all" : r.key)}
            className={cn(
              "rounded-lg border p-4 text-left transition-all",
              r.bg, r.border,
              riskFilter === r.key ? "ring-2 ring-offset-1 ring-blue-400" : ""
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-3 h-3 rounded-full ${r.dot}`} />
              <span className={`text-xs font-medium ${r.text}`}>{r.label}</span>
            </div>
            <p className={`text-2xl font-bold ${r.text}`}>{r.count}</p>
            <p className={`text-xs ${r.text} opacity-70`}>名</p>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">定着支援一覧</h2>
          <p className="text-xs text-slate-500">{filtered.length} 件</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">スタッフ</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">施設</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">入職日</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">勤続</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">フォロータイミング</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">リスク</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">リスク要因</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">次回アクション</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">担当</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((check) => (
                <tr
                  key={check.id}
                  className={cn(
                    "border-b border-slate-100 transition-colors",
                    check.risk === "critical" ? "bg-red-50 hover:bg-red-100" :
                    check.risk === "high" ? "bg-orange-50 hover:bg-orange-100" :
                    "hover:bg-slate-50"
                  )}
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900 whitespace-nowrap">{check.candidateName}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-xs text-slate-600 max-w-40 truncate">{check.facilityName}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{check.joinedDate}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                    {check.daysWorked > 0 ? `${check.daysWorked}日` : "入職前"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded whitespace-nowrap">
                      {FOLLOW_UP_TIMING_LABELS[check.timing]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {RISK_ICON[check.risk]}
                      <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full", RISK_BADGE[check.risk])}>
                        {RETENTION_RISK_LABELS[check.risk]}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {check.riskFactors.length > 0 ? (
                      <ul className="space-y-0.5">
                        {check.riskFactors.slice(0, 2).map((f, i) => (
                          <li key={i} className="text-xs text-slate-600 flex items-start gap-1">
                            <span className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 flex-shrink-0" />
                            <span className="max-w-40 truncate">{f}</span>
                          </li>
                        ))}
                        {check.riskFactors.length > 2 && (
                          <li className="text-xs text-slate-400">他{check.riskFactors.length - 2}件</li>
                        )}
                      </ul>
                    ) : (
                      <span className="text-xs text-slate-300">なし</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-xs text-slate-700 max-w-44 truncate">{check.nextAction}</p>
                      <p className="text-xs text-slate-400">{check.scheduledDate}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{check.assignedStaff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
