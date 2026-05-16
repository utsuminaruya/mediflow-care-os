"use client";

import { useState } from "react";
import { MessageSquare, Send, Copy, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type RecipientType = "candidate" | "facility";
type MessagePurpose = string;

interface Template {
  id: string;
  recipientType: RecipientType;
  purpose: string;
  label: string;
  templateJa: string;
  templateVi?: string;
}

const TEMPLATES: Template[] = [
  {
    id: "t001",
    recipientType: "candidate",
    purpose: "interview_invite",
    label: "面談のご案内",
    templateJa: `【面談のご案内】

{candidate_name}様

いつもお世話になっております。Mediflowの{staff_name}と申します。

この度、ご登録いただいた情報を拝見し、ぜひ一度ご面談させていただきたくご連絡いたしました。

日時：{date}
場所：オンライン（Zoom）
所要時間：約60分

ご都合がよろしければ、ご連絡ください。ご質問がございましたら、お気軽にお申し付けください。

何卒よろしくお願いいたします。`,
    templateVi: `【Thông báo buổi phỏng vấn】

Kính gửi {candidate_name},

Cảm ơn bạn đã đăng ký với chúng tôi. Tôi là {staff_name} từ Mediflow.

Chúng tôi muốn mời bạn tham gia buổi phỏng vấn sau khi xem xét thông tin của bạn.

Ngày giờ: {date}
Địa điểm: Trực tuyến (Zoom)
Thời gian: Khoảng 60 phút

Nếu bạn có thể tham dự, vui lòng liên hệ với chúng tôi.`,
  },
  {
    id: "t002",
    recipientType: "candidate",
    purpose: "job_introduction",
    label: "お仕事のご紹介",
    templateJa: `【お仕事のご紹介】

{candidate_name}様

Mediflowの{staff_name}です。

この度、{candidate_name}様のご希望に合うお仕事をご紹介させていただきたくご連絡いたしました。

【施設概要】
・施設名：{facility_name}
・種別：{facility_type}
・所在地：{location}
・給与：{salary}
・夜勤：{night_shift}

ご興味があれば、詳細をご説明いたします。ぜひご検討ください。`,
    templateVi: `【Giới thiệu việc làm】

Kính gửi {candidate_name},

Tôi là {staff_name} từ Mediflow.

Chúng tôi muốn giới thiệu một cơ hội việc làm phù hợp với nguyện vọng của bạn.

【Thông tin cơ sở】
・Tên cơ sở: {facility_name}
・Loại: {facility_type}
・Địa điểm: {location}
・Lương: {salary}
・Ca đêm: {night_shift}

Nếu bạn quan tâm, vui lòng liên hệ để biết thêm chi tiết.`,
  },
  {
    id: "t003",
    recipientType: "candidate",
    purpose: "concern_check",
    label: "定着確認（生活・就業状況）",
    templateJa: `【近況確認】

{candidate_name}様

いつもお疲れ様です。Mediflowの{staff_name}です。

{facility_name}に入職されてから{period}が経過しました。

お仕事や生活はいかがでしょうか。何かご不安なことやお困りのことがあれば、ぜひお気軽にご連絡ください。

引き続きサポートいたしますので、何でもお気軽にご相談ください。

どうぞよろしくお願いいたします。`,
    templateVi: `【Kiểm tra tình hình】

Kính gửi {candidate_name},

Tôi là {staff_name} từ Mediflow. Cảm ơn bạn vì sự nỗ lực hàng ngày.

Đã {period} kể từ khi bạn bắt đầu làm việc tại {facility_name}.

Công việc và cuộc sống của bạn như thế nào? Nếu có bất kỳ lo lắng hay khó khăn nào, xin hãy liên hệ với chúng tôi bất cứ lúc nào.`,
  },
  {
    id: "t004",
    recipientType: "facility",
    purpose: "candidate_recommendation",
    label: "候補者推薦（施設向け）",
    templateJa: `【候補者のご推薦】

{contact_person}様

お世話になっております。Mediflowの{staff_name}と申します。

この度、{facility_name}様に、介護職員候補者をご推薦させていただきたくご連絡いたしました。

【候補者プロフィール】
・氏名：{candidate_name}
・国籍：{nationality}
・日本語レベル：{japanese_level}
・在留資格：{residence_status}
・介護経験：{experience_years}年
・資格：{qualifications}

詳細な推薦書を添付しております。ご関心をお持ちいただけましたら、面接の機会をいただけますと幸いです。

どうぞよろしくお願いいたします。`,
  },
  {
    id: "t005",
    recipientType: "facility",
    purpose: "interview_request",
    label: "面接のお願い（施設向け）",
    templateJa: `【面接のご依頼】

{contact_person}様

お世話になっております。Mediflowの{staff_name}です。

先日ご推薦いたしました{candidate_name}様について、貴施設での面接の機会をいただけますでしょうか。

候補者は以下の日程でご対応可能です。
・{date_option_1}
・{date_option_2}
・{date_option_3}

ご都合のよろしい日程がございましたら、ご連絡いただけますと幸いです。

どうぞよろしくお願いいたします。`,
  },
  {
    id: "t006",
    recipientType: "facility",
    purpose: "retention_report",
    label: "定着状況報告（施設向け）",
    templateJa: `【定着状況のご報告】

{contact_person}様

お世話になっております。Mediflowの{staff_name}です。

{candidate_name}様の定着状況についてご報告いたします。

入職から{period}が経過し、定期フォローアップを実施いたしました。

【現在の状況】
{current_status}

【サポート内容】
{support_content}

引き続き{candidate_name}様をサポートしてまいります。何かお気づきの点がございましたら、お気軽にご連絡ください。

どうぞよろしくお願いいたします。`,
  },
];

const PURPOSE_LABELS: Record<string, string> = {
  interview_invite: "面談のご案内",
  job_introduction: "お仕事のご紹介",
  concern_check: "定着確認",
  candidate_recommendation: "候補者推薦",
  interview_request: "面接のお願い",
  retention_report: "定着状況報告",
};

export default function MessagesPage() {
  const [recipientType, setRecipientType] = useState<RecipientType>("candidate");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [language, setLanguage] = useState<"japanese" | "vietnamese">("japanese");
  const [copied, setCopied] = useState(false);

  const filtered = TEMPLATES.filter((t) => t.recipientType === recipientType);

  const handleCopy = () => {
    const text = language === "vietnamese" && selectedTemplate?.templateVi
      ? selectedTemplate.templateVi
      : selectedTemplate?.templateJa || "";
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Recipient Type Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => { setRecipientType("candidate"); setSelectedTemplate(null); }}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            recipientType === "candidate" ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          )}
        >
          候補者向け
        </button>
        <button
          onClick={() => { setRecipientType("facility"); setSelectedTemplate(null); }}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            recipientType === "facility" ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          )}
        >
          施設向け
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Template List */}
        <div className="lg:col-span-2 space-y-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide px-1">テンプレート一覧</p>
          {filtered.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              className={cn(
                "w-full text-left p-4 rounded-lg border transition-colors",
                selectedTemplate?.id === template.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              )}
            >
              <div className="flex items-start gap-3">
                <MessageSquare className={cn("w-4 h-4 mt-0.5 flex-shrink-0", selectedTemplate?.id === template.id ? "text-blue-600" : "text-slate-400")} />
                <div>
                  <p className={cn("text-sm font-medium", selectedTemplate?.id === template.id ? "text-blue-900" : "text-slate-800")}>
                    {template.label}
                  </p>
                  {template.templateVi && (
                    <p className="text-xs text-slate-400 mt-0.5">ベトナム語対応あり</p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Preview */}
        <div className="lg:col-span-3">
          {selectedTemplate ? (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">{selectedTemplate.label}</h2>
                <div className="flex items-center gap-2">
                  {selectedTemplate.templateVi && (
                    <div className="flex items-center gap-1 border border-slate-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setLanguage("japanese")}
                        className={cn("text-xs px-3 py-1.5 transition-colors", language === "japanese" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50")}
                      >
                        日本語
                      </button>
                      <button
                        onClick={() => setLanguage("vietnamese")}
                        className={cn("text-xs px-3 py-1.5 transition-colors", language === "vietnamese" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50")}
                      >
                        ベトナム語
                      </button>
                    </div>
                  )}
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "コピー完了" : "コピー"}
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {language === "vietnamese" && selectedTemplate.templateVi
                    ? selectedTemplate.templateVi
                    : selectedTemplate.templateJa}
                </pre>
              </div>

              {/* Variables hint */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-amber-800 mb-2">変数の置き換え</p>
                <p className="text-xs text-amber-700">
                  {"{candidate_name}"} → 候補者名 ・ {"{facility_name}"} → 施設名 ・ {"{staff_name}"} → 担当者名 ・ {"{date}"} → 日付
                </p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  <Send className="w-4 h-4" />
                  このテンプレートを使用
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-10 flex flex-col items-center justify-center text-center">
              <MessageSquare className="w-12 h-12 text-slate-200 mb-3" />
              <p className="text-sm text-slate-500">テンプレートを選択してください</p>
              <p className="text-xs text-slate-400 mt-1">左側の一覧からテンプレートを選ぶと、プレビューが表示されます</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
