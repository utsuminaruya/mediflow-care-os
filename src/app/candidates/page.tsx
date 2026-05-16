"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Filter, ChevronRight } from "lucide-react";
import { mockCandidates } from "@/lib/mock-data";
import {
  CANDIDATE_STATUS_LABELS,
  JAPANESE_LEVEL_LABELS,
  RETENTION_RISK_LABELS,
  type CandidateStatus,
  type RetentionRisk,
} from "@/types/candidate";
import { cn } from "@/lib/utils";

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

export default function CandidatesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [riskFilter, setRiskFilter] = useState<string>("all");

  const filtered = mockCandidates.filter((c) => {
    const matchSearch =
      search === "" ||
      c.fullName.includes(search) ||
      c.romanName.toLowerCase().includes(search.toLowerCase()) ||
      c.nationality.includes(search);
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    const matchRisk = riskFilter === "all" || c.retentionRisk === riskFilter;
    return matchSearch && matchStatus && matchRisk;
  });

  return (
    <div className="space-y-5">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{filtered.length} 名の候補者</p>
        <Link
          href="/candidates/new"
          className="flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          候補者登録
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-48">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="名前・国籍で検索..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 text-sm outline-none text-slate-700 placeholder-slate-400"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 outline-none bg-white"
            >
              <option value="all">全ステータス</option>
              {Object.entries(CANDIDATE_STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="text-sm text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 outline-none bg-white"
            >
              <option value="all">全リスク</option>
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
              <option value="critical">緊急</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">氏名</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">国籍</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">在留資格</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">日本語</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">ステータス</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">リスク</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">次回対応</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">担当</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((candidate) => (
                <tr
                  key={candidate.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-slate-900">{candidate.fullName}</p>
                      <p className="text-xs text-slate-400">{candidate.romanName}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{candidate.nationality}</td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{candidate.residenceStatus}</td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-700">
                      {JAPANESE_LEVEL_LABELS[candidate.japaneseLevel]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap", STATUS_BADGE[candidate.status])}>
                      {CANDIDATE_STATUS_LABELS[candidate.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("text-xs font-medium px-2 py-1 rounded-full", RISK_BADGE[candidate.retentionRisk])}>
                      {RETENTION_RISK_LABELS[candidate.retentionRisk]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-xs text-slate-700 max-w-36 truncate">{candidate.nextAction}</p>
                      {candidate.nextActionDate && (
                        <p className="text-xs text-slate-400">{candidate.nextActionDate}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{candidate.assignedStaff}</td>
                  <td className="px-4 py-3">
                    <Link href={`/candidates/${candidate.id}`} className="text-slate-400 hover:text-blue-600">
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
