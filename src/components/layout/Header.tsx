"use client";

import { usePathname } from "next/navigation";
import { Bell, User } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "ダッシュボード",
  "/candidates": "候補者管理",
  "/candidates/new": "候補者登録",
  "/facilities": "施設管理",
  "/placements": "採用進捗",
  "/retention": "定着支援",
  "/messages": "メッセージ支援",
  "/ai/recommendation": "AI推薦文生成",
  "/settings": "設定",
};

function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname.startsWith("/candidates/") && pathname !== "/candidates/new") return "候補者詳細";
  if (pathname.startsWith("/facilities/")) return "施設詳細";
  return "Mediflow Care OS";
}

export default function Header() {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-20">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Bell className="w-5 h-5 text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900 leading-tight">田中 美咲</p>
            <p className="text-xs text-slate-500 leading-tight">コーディネーター</p>
          </div>
        </div>
      </div>
    </header>
  );
}
