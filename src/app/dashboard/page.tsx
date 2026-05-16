import {
  Users,
  Building2,
  Calendar,
  CheckCircle,
  Heart,
  AlertTriangle,
  Clock,
  TrendingUp,
} from "lucide-react";
import { mockCandidates, mockPlacements, mockRetentionChecks } from "@/lib/mock-data";
import { CANDIDATE_STATUS_LABELS } from "@/types/candidate";

const statusOrder = [
  "new_application",
  "screening",
  "interview_scheduled",
  "interview_completed",
  "recommended_to_facility",
  "facility_interview",
  "offer",
  "offer_accepted",
  "pre_onboarding",
  "joined",
  "retention_support",
] as const;

export default function DashboardPage() {
  const total = mockCandidates.length;
  const interviewScheduled = mockCandidates.filter((c) => c.status === "interview_scheduled").length;
  const recommended = mockCandidates.filter((c) => c.status === "recommended_to_facility" || c.status === "facility_interview").length;
  const offers = mockCandidates.filter((c) => c.status === "offer" || c.status === "offer_accepted").length;
  const joined = mockCandidates.filter((c) => c.status === "joined").length;
  const retentionSupport = mockCandidates.filter((c) => c.status === "retention_support").length;
  const highRisk = mockCandidates.filter((c) => c.retentionRisk === "high" || c.retentionRisk === "critical").length;
  const needsAction = mockCandidates.filter((c) => c.nextActionDate && c.nextActionDate <= "2024-06-14").length;

  const riskCounts = {
    low: mockCandidates.filter((c) => c.retentionRisk === "low").length,
    medium: mockCandidates.filter((c) => c.retentionRisk === "medium").length,
    high: mockCandidates.filter((c) => c.retentionRisk === "high").length,
    critical: mockCandidates.filter((c) => c.retentionRisk === "critical").length,
  };

  const pipelineCounts = statusOrder.map((status) => ({
    status,
    label: CANDIDATE_STATUS_LABELS[status],
    count: mockCandidates.filter((c) => c.status === status).length,
  }));

  const kpis = [
    { label: "登録候補者数", value: total, icon: Users, color: "blue", bg: "bg-blue-50", iconColor: "text-blue-600" },
    { label: "面談予定数", value: interviewScheduled, icon: Calendar, color: "violet", bg: "bg-violet-50", iconColor: "text-violet-600" },
    { label: "施設紹介中", value: recommended, icon: Building2, color: "cyan", bg: "bg-cyan-50", iconColor: "text-cyan-600" },
    { label: "内定数", value: offers, icon: CheckCircle, color: "emerald", bg: "bg-emerald-50", iconColor: "text-emerald-600" },
    { label: "入職済み", value: joined, icon: TrendingUp, color: "green", bg: "bg-green-50", iconColor: "text-green-600" },
    { label: "定着支援中", value: retentionSupport, icon: Heart, color: "lime", bg: "bg-lime-50", iconColor: "text-lime-600" },
    { label: "離職リスク高", value: highRisk, icon: AlertTriangle, color: "orange", bg: "bg-orange-50", iconColor: "text-orange-600" },
    { label: "今週対応必要", value: needsAction, icon: Clock, color: "red", bg: "bg-red-50", iconColor: "text-red-600" },
  ];

  const todayTasks = [
    { label: "グエン・ティ・フオン の面接日程調整", priority: "high", due: "本日" },
    { label: "タン・ティ・マイ・リン 緊急面談実施", priority: "critical", due: "本日" },
    { label: "ウィクラマシンハ・サマンタ・プリヤ 定着面談（3か月）", priority: "medium", due: "6/14" },
    { label: "ライ・バハドゥール・タマン 入職書類確認", priority: "medium", due: "6/20" },
    { label: "施設 港の郷 への候補者紹介状送付", priority: "low", due: "6/10" },
  ];

  const recentActivities = [
    { text: "シャルマ・ラジェシュ・クマール が東京リハビリセンターから内定を受けました", time: "2時間前", type: "success" },
    { text: "タン・ティ・マイ・リン の離職リスクが「高」に更新されました", time: "4時間前", type: "warning" },
    { text: "デラロサ・マリア・クリスティン が内定を承諾しました", time: "1日前", type: "success" },
    { text: "スティ・ワヒユ・ニングシー への推薦文を大阪の杜に送付しました", time: "1日前", type: "info" },
    { text: "ファム・ミン・デュック の書類確認が完了しました", time: "2日前", type: "info" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <div className={`w-8 h-8 ${kpi.bg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${kpi.iconColor}`} />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900">{kpi.value}</p>
              <p className="text-xs text-slate-400 mt-1">名</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">採用パイプライン</h2>
          <div className="space-y-2">
            {pipelineCounts.map((item) => {
              const maxCount = Math.max(...pipelineCounts.map((p) => p.count), 1);
              const width = item.count === 0 ? 4 : (item.count / maxCount) * 100;
              return (
                <div key={item.status} className="flex items-center gap-3">
                  <p className="text-xs text-slate-500 w-28 flex-shrink-0 text-right">{item.label}</p>
                  <div className="flex-1 bg-slate-100 rounded-full h-5 relative">
                    <div
                      className="h-5 rounded-full bg-blue-500 transition-all"
                      style={{ width: `${width}%` }}
                    />
                    {item.count > 0 && (
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                        {item.count}名
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-slate-700 w-8 text-right">{item.count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Risk Summary */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">定着リスク概要</h2>
          <div className="space-y-3">
            {[
              { label: "低リスク", count: riskCounts.low, color: "bg-green-500", textColor: "text-green-700", bg: "bg-green-50" },
              { label: "中リスク", count: riskCounts.medium, color: "bg-amber-500", textColor: "text-amber-700", bg: "bg-amber-50" },
              { label: "高リスク", count: riskCounts.high, color: "bg-orange-500", textColor: "text-orange-700", bg: "bg-orange-50" },
              { label: "緊急", count: riskCounts.critical, color: "bg-red-500", textColor: "text-red-700", bg: "bg-red-50" },
            ].map((r) => (
              <div key={r.label} className={`flex items-center justify-between p-3 rounded-lg ${r.bg}`}>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${r.color}`} />
                  <span className={`text-sm font-medium ${r.textColor}`}>{r.label}</span>
                </div>
                <span className={`text-lg font-bold ${r.textColor}`}>{r.count}名</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-500">合計 {Object.values(riskCounts).reduce((a, b) => a + b, 0)} 名の定着状況を管理中</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">今日のタスク</h2>
          <div className="space-y-2">
            {todayTasks.map((task, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  task.priority === "critical" ? "bg-red-500" :
                  task.priority === "high" ? "bg-orange-500" :
                  task.priority === "medium" ? "bg-amber-500" : "bg-slate-300"
                }`} />
                <p className="text-sm text-slate-700 flex-1">{task.label}</p>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${
                  task.priority === "critical" ? "bg-red-100 text-red-700" :
                  task.priority === "high" ? "bg-orange-100 text-orange-700" :
                  task.priority === "medium" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"
                }`}>{task.due}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">最近の活動</h2>
          <div className="space-y-3">
            {recentActivities.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  activity.type === "success" ? "bg-green-500" :
                  activity.type === "warning" ? "bg-amber-500" : "bg-blue-400"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700">{activity.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
