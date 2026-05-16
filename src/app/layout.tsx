import type { Metadata } from "next";
import "./globals.css";
import AppSidebar from "@/components/layout/AppSidebar";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Mediflow Care OS",
  description: "外国人介護人材支援システム",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "#F4F6FB" }}>
          <AppSidebar />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0, marginLeft: "232px" }}>
            <Header />
            <main style={{ flex: 1, overflow: "auto", padding: "24px 28px" }}>
              <div className="mf-page">{children}</div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
