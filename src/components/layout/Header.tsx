"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard":        "ダッシュボード",
  "/candidates":       "候補者管理",
  "/candidates/new":   "候補者登録",
  "/facilities":       "施設管理",
  "/placements":       "採用進捗",
  "/retention":        "定着支援",
  "/messages":         "メッセージ支援",
  "/ai/recommendation":"AI推薦文",
  "/settings":         "設定",
};

function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname.startsWith("/candidates/") && pathname !== "/candidates/new") return "候補者詳細";
  if (pathname.startsWith("/facilities/")) return "施設詳細";
  return "Mediflow Care OS";
}

const bellPath = "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9";

export default function Header() {
  const pathname = usePathname();
  const title = getPageTitle(pathname);
  const [notif, setNotif] = useState(true);

  return (
    <header style={{
      height: "62px", background: "white", borderBottom: "1px solid #E8ECF5",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 26px", flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
    }}>
      <h1 style={{ fontSize: "18px", fontWeight: 700, color: "#1A1F36", letterSpacing: "-0.02em" }}>
        {title}
      </h1>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <button
          onClick={() => setNotif(false)}
          style={{
            width: "38px", height: "38px", borderRadius: "9px",
            background: "#F4F6FB", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
          }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
            stroke={notif ? "#F59E0B" : "#9CA3AF"} strokeWidth="1.75"
            strokeLinecap="round" strokeLinejoin="round">
            <path d={bellPath} />
          </svg>
          {notif && (
            <span style={{
              position: "absolute", top: "7px", right: "7px",
              width: "7px", height: "7px", borderRadius: "50%",
              background: "#EF4444", border: "2px solid white",
            }} className="mf-pulse" />
          )}
        </button>

        <div style={{
          display: "flex", alignItems: "center", gap: "9px",
          cursor: "pointer", padding: "5px 8px 5px 5px", borderRadius: "9px",
        }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "9px",
            background: "linear-gradient(135deg, #4F5BD5, #3A0CA3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 700, fontSize: "13px", flexShrink: 0,
          }}>田</div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "#1A1F36", lineHeight: 1.3 }}>田中 美咲</div>
            <div style={{ fontSize: "11px", color: "#7C8DB5", lineHeight: 1.3 }}>コーディネーター</div>
          </div>
        </div>
      </div>
    </header>
  );
}
