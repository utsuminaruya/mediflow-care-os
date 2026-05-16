"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { id: "dashboard",  label: "ダッシュボード", href: "/dashboard",         badge: null },
  { id: "candidates", label: "候補者管理",     href: "/candidates",        badge: 12   },
  { id: "facilities", label: "施設管理",       href: "/facilities",        badge: 12   },
  { id: "placements", label: "採用進捗",       href: "/placements",        badge: null },
  { id: "retention",  label: "定着支援",       href: "/retention",         badge: null },
  { id: "messages",   label: "メッセージ支援", href: "/messages",          badge: null },
  { id: "ai",         label: "AI推薦文",       href: "/ai/recommendation", badge: null },
  { id: "settings",   label: "設定",           href: "/settings",          badge: null },
];

const ICON_PATHS: Record<string, string> = {
  dashboard:  "M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z",
  candidates: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  facilities: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  placements: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  retention:  "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  messages:   "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  ai:         "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
  settings:   "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
};

function NavIcon({ id, active }: { id: string; active: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke={active ? "#818CF8" : "rgba(255,255,255,0.4)"}
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICON_PATHS[id] || ICON_PATHS.settings} />
    </svg>
  );
}

export default function AppSidebar() {
  const pathname = usePathname();

  const isActive = (item: typeof NAV_ITEMS[0]) => {
    if (item.href === "/dashboard") return pathname === "/dashboard" || pathname === "/";
    return pathname.startsWith(item.href);
  };

  return (
    <aside style={{
      position: "fixed", left: 0, top: 0, height: "100vh", width: "232px",
      background: "#0E1629", display: "flex", flexDirection: "column",
      overflow: "hidden", flexShrink: 0, zIndex: 30,
    }}>
      {/* Logo */}
      <div style={{ padding: "18px 16px 14px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "34px", height: "34px", borderRadius: "9px",
            background: "linear-gradient(135deg, #4F5BD5, #3A0CA3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 800, fontSize: "16px", flexShrink: 0,
          }}>M</div>
          <div>
            <div style={{ color: "white", fontWeight: 700, fontSize: "14px", letterSpacing: "-0.01em" }}>Mediflow</div>
            <div style={{ color: "rgba(255,255,255,0.38)", fontSize: "10.5px", marginTop: "1px" }}>Care OS</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: "2px", overflowY: "auto" }}>
        {NAV_ITEMS.map(item => {
          const active = isActive(item);
          return (
            <Link key={item.id} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "9px",
              padding: "9px 11px", borderRadius: "9px", textDecoration: "none",
              background: active ? "rgba(79,91,213,0.22)" : "transparent",
              color: active ? "#A5B4FC" : "rgba(255,255,255,0.48)",
              fontSize: "13.5px", fontWeight: active ? 600 : 400,
              position: "relative", transition: "all 0.18s ease",
            }}>
              {active && (
                <div style={{
                  position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
                  width: "3px", height: "18px", borderRadius: "0 3px 3px 0",
                  background: "#4F5BD5",
                }} />
              )}
              <NavIcon id={item.id} active={active} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  background: active ? "rgba(79,91,213,0.5)" : "rgba(255,255,255,0.1)",
                  color: active ? "#C7D2FE" : "rgba(255,255,255,0.5)",
                  fontSize: "10.5px", fontWeight: 700,
                  padding: "1px 6px", borderRadius: "8px",
                }}>{item.badge}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "10px 16px 16px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ fontSize: "9.5px", color: "rgba(255,255,255,0.22)", lineHeight: 1.7 }}>
          © 2024 Mediflow Care OS<br />外国人介護人材支援システム
        </div>
      </div>
    </aside>
  );
}
