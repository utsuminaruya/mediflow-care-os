"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ChevronRight, Users } from "lucide-react";
import { mockFacilities } from "@/lib/mock-data";
import { FACILITY_TYPE_LABELS, HIRING_INTENT_LABELS, type HiringIntent, type FacilityType } from "@/types/facility";
import { cn } from "@/lib/utils";

const INTENT_BADGE: Record<HiringIntent, string> = {
  high: "bg-green-100 text-green-700",
  medium: "bg-blue-100 text-blue-700",
  low: "bg-amber-100 text-amber-700",
  paused: "bg-slate-100 text-slate-600",
};

export default function FacilitiesPage() {
  const [search, setSearch] = useState("");
  const [prefFilter, setPrefFilter] = useState("all");
  const [intentFilter, setIntentFilter] = useState("all");

  const prefectures = Array.from(new Set(mockFacilities.map((f) => f.prefecture)));

  const filtered = mockFacilities.filter((f) => {
    const matchSearch =
      search === "" ||
      f.facilityName.includes(search) ||
      f.corporationName.includes(search) ||
      f.contactPerson.includes(search);
    const matchPref = prefFilter === "all" || f.prefecture === prefFilter;
    const matchIntent = intentFilter === "all" || f.hiringIntent === intentFilter;
    return matchSearch && matchPref && matchIntent;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{filtered.length} 施設</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-48">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="施設名・法人名・担当者で検索..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 text-sm outline-none text-slate-700 placeholder-slate-400"
            />
          </div>
          <select
            value={prefFilter}
            onChange={(e) => setPrefFilter(e.target.value)}
            className="text-sm text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 outline-none bg-white"
          >
            <option value="all">全都道府県</option>
            {prefectures.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <select
            value={intentFilter}
            onChange={(e) => setIntentFilter(e.target.value)}
            className="text-sm text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 outline-none bg-white"
          >
            <option value="all">全採用意欲</option>
            {Object.entries(HIRING_INTENT_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">施設名</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">種別</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">所在地</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">担当者</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">外国人スタッフ</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">必要日本語</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">採用意欲</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">紹介数</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((facility) => (
                <tr key={facility.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-slate-900">{facility.facilityName}</p>
                      <p className="text-xs text-slate-400">{facility.corporationName}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-slate-600 whitespace-nowrap">{FACILITY_TYPE_LABELS[facility.facilityType]}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">{facility.prefecture}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{facility.contactPerson}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-slate-600">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-xs">{facility.foreignStaffCount}名</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-slate-700">{facility.requiredJapaneseLevel}</td>
                  <td className="px-4 py-3">
                    <span className={cn("text-xs font-medium px-2 py-1 rounded-full", INTENT_BADGE[facility.hiringIntent])}>
                      {HIRING_INTENT_LABELS[facility.hiringIntent]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{facility.currentIntroductionsCount}件</td>
                  <td className="px-4 py-3">
                    <Link href={`/facilities/${facility.id}`} className="text-slate-400 hover:text-blue-600">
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
