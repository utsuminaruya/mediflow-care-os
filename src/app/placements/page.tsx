"use client";

import { mockPlacements } from "@/lib/mock-data";
import { PLACEMENT_STATUS_LABELS, type PlacementStatus } from "@/types/placement";
import { cn, formatDate } from "@/lib/utils";
import { Calendar, Clock } from "lucide-react";

const KANBAN_COLUMNS: { status: PlacementStatus; color: string; headerColor: string }[] = [
  { status: "candidate_selected", color: "bg-blue-50 border-blue-200", headerColor: "text-blue-700 bg-blue-100" },
  { status: "recommendation_sent", color: "bg-indigo-50 border-indigo-200", headerColor: "text-indigo-700 bg-indigo-100" },
  { status: "interview_scheduling", color: "bg-violet-50 border-violet-200", headerColor: "text-violet-700 bg-violet-100" },
  { status: "interview_scheduled", color: "bg-purple-50 border-purple-200", headerColor: "text-purple-700 bg-purple-100" },
  { status: "interview_completed", color: "bg-cyan-50 border-cyan-200", headerColor: "text-cyan-700 bg-cyan-100" },
  { status: "offer", color: "bg-emerald-50 border-emerald-200", headerColor: "text-emerald-700 bg-emerald-100" },
  { status: "offer_accepted", color: "bg-green-50 border-green-200", headerColor: "text-green-700 bg-green-100" },
  { status: "pre_onboarding", color: "bg-teal-50 border-teal-200", headerColor: "text-teal-700 bg-teal-100" },
  { status: "joined", color: "bg-green-50 border-green-300", headerColor: "text-green-800 bg-green-200" },
];

export default function PlacementsPage() {
  const activeStatuses = KANBAN_COLUMNS.map((c) => c.status);
  const activePlacements = mockPlacements.filter((p) => activeStatuses.includes(p.status));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">進行中: {activePlacements.length} 件の採用進捗</p>
      </div>

      {/* Kanban Board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4" style={{ minWidth: `${KANBAN_COLUMNS.length * 240}px` }}>
          {KANBAN_COLUMNS.map((col) => {
            const cards = mockPlacements.filter((p) => p.status === col.status);
            return (
              <div key={col.status} className="flex-1 min-w-52">
                <div className={cn("rounded-t-lg px-3 py-2 flex items-center justify-between", col.headerColor)}>
                  <span className="text-xs font-semibold">{PLACEMENT_STATUS_LABELS[col.status]}</span>
                  <span className="text-xs font-bold">{cards.length}</span>
                </div>
                <div className={cn("min-h-40 rounded-b-lg border border-t-0 p-2 space-y-2", col.color)}>
                  {cards.map((placement) => (
                    <div key={placement.id} className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm">
                      <p className="text-xs font-semibold text-slate-900 mb-1">{placement.candidateName}</p>
                      <p className="text-xs text-slate-500 mb-2 leading-tight">{placement.facilityName}</p>
                      {placement.interviewDate && (
                        <div className="flex items-center gap-1 text-xs text-violet-600 mb-1">
                          <Calendar className="w-3 h-3" />
                          面接: {placement.interviewDate}
                        </div>
                      )}
                      {placement.nextActionDate && (
                        <div className="flex items-center gap-1 text-xs text-amber-600 mb-1">
                          <Clock className="w-3 h-3" />
                          {placement.nextActionDate}
                        </div>
                      )}
                      <p className="text-xs text-slate-400 truncate">{placement.nextAction}</p>
                      <p className="text-xs text-slate-300 mt-1">{placement.assignedStaff}</p>
                    </div>
                  ))}
                  {cards.length === 0 && (
                    <div className="flex items-center justify-center h-24 text-xs text-slate-300">
                      なし
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Table View */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900">全件一覧</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">候補者</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">施設</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">ステータス</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">面接日</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">次回対応</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">担当</th>
              </tr>
            </thead>
            <tbody>
              {mockPlacements.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{p.candidateName}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{p.facilityName}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full whitespace-nowrap">
                      {PLACEMENT_STATUS_LABELS[p.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{p.interviewDate || "—"}</td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-xs text-slate-700 max-w-40 truncate">{p.nextAction}</p>
                      {p.nextActionDate && <p className="text-xs text-slate-400">{p.nextActionDate}</p>}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{p.assignedStaff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
