"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type RecipientType = "candidate" | "facility";

interface Template {
  id: string;
  recipientType: RecipientType;
  label: string;
  hasVietnamese: boolean;
  templateJa: string;
  templateVi?: string;
}

const TEMPLATES: Template[] = [
  {
    id: "t001", recipientType: "candidate", label: "面談のご案内", hasVietnamese: true,
    templateJa: `【面談のご案内】\n\n{candidate_name}様\n\nいつもお世話になっております。Mediflowの{staff_name}と申します。\n\nこの度、ご登録いただいた情報を拝見し、ぜひ一度ご面談させていただきたくご連絡いたしました。\n\n日時：{date}\n場所：オンライン（Zoom）\n所要時間：約60分\n\nご都合がよろしければ、ご連絡ください。\n\n何卒よろしくお願いいたします。`,
    templateVi: `【Thông báo buổi phỏng vấn】\n\nKính gửi {candidate_name},\n\nTôi là {staff_name} từ Mediflow.\n\nChúng tôi muốn mời bạn tham gia buổi phỏng vấn.\n\nNgày giờ: {date}\nĐịa điểm: Trực tuyến (Zoom)\nThời gian: Khoảng 60 phút\n\nNếu bạn có thể tham dự, vui lòng liên hệ với chúng tôi.`,
  },
  {
    id: "t002", recipientType: "candidate", label: "お仕事のご紹介", hasVietnamese: true,
    templateJa: `【お仕事のご紹介】\n\n{candidate_name}様\n\nMediflowの{staff_name}です。\n\nこの度、{candidate_name}様のご希望に合うお仕事をご紹介させていただきたくご連絡いたしました。\n\n【施設概要】\n・施設名：{facility_name}\n・種別：{facility_type}\n・所在地：{location}\n・給与：{salary}\n・夜勤：{night_shift}\n\nご興味があれば、詳細をご説明いたします。`,
    templateVi: `【Giới thiệu việc làm】\n\nKính gửi {candidate_name},\n\nTôi là {staff_name} từ Mediflow.\n\nChúng tôi muốn giới thiệu một cơ hội việc làm phù hợp với nguyện vọng của bạn.\n\n【Thông tin cơ sở】\n・Tên cơ sở: {facility_name}\n・Loại: {facility_type}\n・Địa điểm: {location}\n・Lương: {salary}\n\nNếu bạn quan tâm, vui lòng liên hệ.`,
  },
  {
    id: "t003", recipientType: "candidate", label: "定着確認（生活・就業状況）", hasVietnamese: true,
    templateJa: `【近況確認】\n\n{candidate_name}様\n\nいつもお疲れ様です。Mediflowの{staff_name}です。\n\n{facility_name}に入職されてから{period}が経過しました。\n\nお仕事や生活はいかがでしょうか。何かご不安なことがあれば、ぜひお気軽にご連絡ください。\n\nどうぞよろしくお願いいたします。`,
    templateVi: `【Kiểm tra tình hình】\n\nKính gửi {candidate_name},\n\nTôi là {staff_name} từ Mediflow.\n\nĐã {period} kể từ khi bạn bắt đầu làm việc tại {facility_name}.\n\nNếu có bất kỳ lo lắng nào, xin hãy liên hệ với chúng tôi.`,
  },
  {
    id: "t004", recipientType: "facility", label: "候補者推薦（施設向け）", hasVietnamese: false,
    templateJa: `【候補者のご推薦】\n\n{contact_person}様\n\nお世話になっております。Mediflowの{staff_name}と申します。\n\nこの度、{facility_name}様に、介護職員候補者をご推薦させていただきたくご連絡いたしました。\n\n【候補者プロフィール】\n・氏名：{candidate_name}\n・国籍：{nationality}\n・日本語レベル：{japanese_level}\n・介護経験：{experience_years}年\n\n詳細な推薦書を添付しております。ご関心をお持ちいただけましたら、面接の機会をいただけますと幸いです。\n\nどうぞよろしくお願いいたします。`,
  },
  {
    id: "t005", recipientType: "facility", label: "面接のお願い（施設向け）", hasVietnamese: false,
    templateJa: `【面接のご依頼】\n\n{contact_person}様\n\nお世話になっております。Mediflowの{staff_name}です。\n\n先日ご推薦いたしました{candidate_name}様について、貴施設での面接の機会をいただけますでしょうか。\n\n候補者は以下の日程でご対応可能です。\n・{date_option_1}\n・{date_option_2}\n・{date_option_3}\n\nご都合のよろしい日程がございましたら、ご連絡いただけますと幸いです。\n\nどうぞよろしくお願いいたします。`,
  },
  {
    id: "t006", recipientType: "facility", label: "定着状況報告（施設向け）", hasVietnamese: false,
    templateJa: `【定着状況のご報告】\n\n{contact_person}様\n\nお世話になっております。Mediflowの{staff_name}です。\n\n{candidate_name}様の定着状況についてご報告いたします。\n入職から{period}が経過し、定期フォローアップを実施いたしました。\n\n【現在の状況】\n{current_status}\n\n【サポート内容】\n{support_content}\n\n引き続きサポートしてまいります。\n\nどうぞよろしくお願いいたします。`,
  },
];

const CHAT_PATH  = "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z";
const COPY_PATH  = "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z";
const CHECK_PATH = "M5 13l4 4L19 7";
const SEND_PATH  = "M12 19l9 2-9-18-9 18 9-2zm0 0v-8";

export default function MessagesPage() {
  const [recipientType, setRecipientType] = useState<RecipientType>("candidate");
  const [selected, setSelected] = useState<Template | null>(null);
  const [language, setLanguage] = useState<"ja" | "vi">("ja");
  const [copied, setCopied] = useState(false);

  const filtered = TEMPLATES.filter(t => t.recipientType === recipientType);

  const handleCopy = () => {
    const text = language === "vi" && selected?.templateVi ? selected.templateVi : selected?.templateJa || "";
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayText = language === "vi" && selected?.templateVi ? selected.templateVi : selected?.templateJa || "";

  return (
    <div style={{ maxWidth: "1200px" }}>
      {/* Toggle tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        {([["candidate", "候補者向け"], ["facility", "施設向け"]] as [RecipientType, string][]).map(([type, label]) => (
          <button
            key={type}
            onClick={() => { setRecipientType(type); setSelected(null); }}
            style={{
              padding: "9px 20px", outline: "none", borderRadius: "9px", cursor: "pointer", fontFamily: "inherit",
              fontSize: "13.5px", fontWeight: 600,
              background: recipientType === type ? "linear-gradient(135deg, #4F5BD5, #3A0CA3)" : "white",
              color: recipientType === type ? "white" : "#7C8DB5",
              boxShadow: recipientType === type ? "0 4px 14px rgba(79,91,213,0.35)" : "0 1px 3px rgba(0,0,0,0.05)",
              border: recipientType === type ? "1px solid transparent" : "1px solid #EDF0F9",
              transition: "all 0.18s ease",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "14px", alignItems: "start" }}>
        {/* Template list */}
        <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #EDF0F9" }}>
            <span style={{ fontSize: "11.5px", fontWeight: 600, color: "#8B97B8", letterSpacing: "0.03em", textTransform: "uppercase" }}>テンプレート一覧</span>
          </div>
          {filtered.map((t, idx) => {
            const active = selected?.id === t.id;
            return (
              <button
                key={t.id}
                onClick={() => { setSelected(t); setLanguage("ja"); }}
                style={{
                  display: "flex", alignItems: "flex-start", gap: "10px",
                  width: "100%", textAlign: "left", padding: "13px 16px",
                  background: active ? "rgba(79,91,213,0.06)" : "white",
                  borderLeft: `3px solid ${active ? "#4F5BD5" : "transparent"}`,
                  borderBottom: idx < filtered.length - 1 ? "1px solid #F4F6FB" : "none",
                  border: "none", cursor: "pointer", fontFamily: "inherit",
                  transition: "all 0.15s ease",
                }}
              >
                <div style={{ marginTop: "1px", flexShrink: 0 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={active ? "#4F5BD5" : "#B0BCDA"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d={CHAT_PATH} />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "13.5px", fontWeight: 600, color: active ? "#3730A3" : "#1A1F36", lineHeight: 1.3 }}>{t.label}</div>
                  {t.hasVietnamese && <div style={{ fontSize: "11px", color: "#B0BCDA", marginTop: "2px" }}>ベトナム語対応あり</div>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Preview pane */}
        {selected ? (
          <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#1A1F36" }}>{selected.label}</h2>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                {selected.hasVietnamese && (
                  <div style={{ display: "flex", border: "1px solid #EDF0F9", borderRadius: "8px", overflow: "hidden" }}>
                    {([["ja", "日本語"], ["vi", "ベトナム語"]] as ["ja" | "vi", string][]).map(([lang, label]) => (
                      <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        style={{
                          padding: "5px 12px", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "12px", fontWeight: 500,
                          background: language === lang ? "#4F5BD5" : "white",
                          color: language === lang ? "white" : "#7C8DB5",
                          transition: "all 0.15s",
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  onClick={handleCopy}
                  style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", background: "white", border: "1px solid #EDF0F9", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit", fontSize: "12.5px", color: copied ? "#059669" : "#6B7A99", transition: "all 0.15s" }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d={copied ? CHECK_PATH : COPY_PATH} />
                  </svg>
                  {copied ? "コピー完了" : "コピー"}
                </button>
              </div>
            </div>

            {/* Template body */}
            <div style={{ background: "#F8FAFF", borderRadius: "10px", padding: "16px", border: "1px solid #EDF0F9", marginBottom: "14px" }}>
              <pre style={{ fontSize: "13.5px", color: "#4A5568", whiteSpace: "pre-wrap", fontFamily: "inherit", lineHeight: 1.7, margin: 0 }}>
                {displayText}
              </pre>
            </div>

            {/* Variables hint */}
            <div style={{ background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "10px", padding: "12px 14px", marginBottom: "14px" }}>
              <div style={{ fontSize: "11.5px", fontWeight: 600, color: "#92400E", marginBottom: "5px" }}>変数の置き換え</div>
              <div style={{ fontSize: "12px", color: "#B45309", lineHeight: 1.6 }}>
                {"{candidate_name}"} → 候補者名 ・ {"{facility_name}"} → 施設名 ・ {"{staff_name}"} → 担当者名 ・ {"{date}"} → 日付
              </div>
            </div>

            <button style={{
              width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              padding: "11px", background: "linear-gradient(135deg, #4F5BD5, #3A0CA3)", border: "none", borderRadius: "9px",
              color: "white", fontSize: "13.5px", fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              boxShadow: "0 4px 14px rgba(79,91,213,0.35)",
            }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={SEND_PATH} /></svg>
              このテンプレートを使用
            </button>
          </div>
        ) : (
          <div style={{ background: "white", borderRadius: "14px", border: "1px solid #EDF0F9", padding: "60px 20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#D1D8E8" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: "12px" }}>
              <path d={CHAT_PATH} />
            </svg>
            <div style={{ fontSize: "14px", color: "#8B97B8", fontWeight: 500, marginBottom: "6px" }}>テンプレートを選択してください</div>
            <div style={{ fontSize: "12.5px", color: "#B0BCDA" }}>左側の一覧からテンプレートを選ぶと、プレビューが表示されます</div>
          </div>
        )}
      </div>
    </div>
  );
}
