"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { CANDIDATE_STATUS_LABELS } from "@/types/candidate";

export default function NewCandidatePage() {
  const [form, setForm] = useState({
    fullName: "",
    romanName: "",
    gender: "female",
    birthDate: "",
    nationality: "",
    currentAddress: "",
    phone: "",
    email: "",
    lineId: "",
    residenceStatus: "特定技能",
    residenceExpiryDate: "",
    japaneseLevel: "N3",
    conversationLevel: "daily",
    careExperienceYears: "0",
    japanWorkExperienceYears: "0",
    desiredSalary: "",
    canWorkNightShift: false,
    needsDormitory: false,
    status: "new_application",
    assignedStaff: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Save className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-lg font-bold text-slate-900 mb-2">登録が完了しました</h2>
        <p className="text-sm text-slate-500 mb-6">候補者情報を登録しました。</p>
        <div className="flex gap-3 justify-center">
          <Link href="/candidates" className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
            候補者一覧へ
          </Link>
          <button onClick={() => setSubmitted(false)} className="border border-slate-200 text-slate-700 px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">
            続けて登録
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-5">
        <Link href="/candidates" className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-4 h-4" />
          候補者一覧
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic Info */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">基本情報</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-medium text-slate-700 mb-1">氏名（漢字・カタカナ）<span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="グエン・ティ・フオン"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-medium text-slate-700 mb-1">ローマ字氏名<span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={form.romanName}
                onChange={(e) => setForm({ ...form, romanName: e.target.value })}
                placeholder="Nguyen Thi Huong"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">性別</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="female">女性</option>
                <option value="male">男性</option>
                <option value="other">その他</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">生年月日<span className="text-red-500">*</span></label>
              <input
                type="date"
                required
                value={form.birthDate}
                onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">国籍<span className="text-red-500">*</span></label>
              <select
                value={form.nationality}
                onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">選択してください</option>
                <option value="ベトナム">ベトナム</option>
                <option value="インドネシア">インドネシア</option>
                <option value="フィリピン">フィリピン</option>
                <option value="ミャンマー">ミャンマー</option>
                <option value="ネパール">ネパール</option>
                <option value="スリランカ">スリランカ</option>
                <option value="その他">その他</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">現住所</label>
              <input
                type="text"
                value={form.currentAddress}
                onChange={(e) => setForm({ ...form, currentAddress: e.target.value })}
                placeholder="神奈川県横浜市中区..."
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">連絡先</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">電話番号<span className="text-red-500">*</span></label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="080-1234-5678"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">メールアドレス</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="example@email.com"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">LINE ID</label>
              <input
                type="text"
                value={form.lineId}
                onChange={(e) => setForm({ ...form, lineId: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Residence & Language */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">在留資格・日本語</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">現在の在留資格</label>
              <select
                value={form.residenceStatus}
                onChange={(e) => setForm({ ...form, residenceStatus: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="特定技能">特定技能</option>
                <option value="技能実習">技能実習</option>
                <option value="介護">介護</option>
                <option value="EPA">EPA</option>
                <option value="留学">留学</option>
                <option value="家族滞在">家族滞在</option>
                <option value="技術・人文知識・国際業務">技術・人文知識・国際業務</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">在留期限</label>
              <input
                type="date"
                value={form.residenceExpiryDate}
                onChange={(e) => setForm({ ...form, residenceExpiryDate: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">日本語レベル</label>
              <select
                value={form.japaneseLevel}
                onChange={(e) => setForm({ ...form, japaneseLevel: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="N1">N1</option>
                <option value="N2">N2</option>
                <option value="N3">N3</option>
                <option value="N4">N4</option>
                <option value="N5">N5</option>
                <option value="none">なし</option>
                <option value="unknown">不明</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">会話力</label>
              <select
                value={form.conversationLevel}
                onChange={(e) => setForm({ ...form, conversationLevel: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="basic">基礎</option>
                <option value="daily">日常会話</option>
                <option value="business">ビジネス</option>
                <option value="fluent">流暢</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">介護経験年数</label>
              <input
                type="number"
                min="0"
                value={form.careExperienceYears}
                onChange={(e) => setForm({ ...form, careExperienceYears: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">日本での就労経験年数</label>
              <input
                type="number"
                min="0"
                value={form.japanWorkExperienceYears}
                onChange={(e) => setForm({ ...form, japanWorkExperienceYears: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Work Conditions */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">希望条件</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">希望給与（月額）</label>
              <input
                type="number"
                value={form.desiredSalary}
                onChange={(e) => setForm({ ...form, desiredSalary: e.target.value })}
                placeholder="200000"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center gap-4 pt-5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.canWorkNightShift}
                  onChange={(e) => setForm({ ...form, canWorkNightShift: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600"
                />
                <span className="text-sm text-slate-700">夜勤可</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.needsDormitory}
                  onChange={(e) => setForm({ ...form, needsDormitory: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600"
                />
                <span className="text-sm text-slate-700">寮希望</span>
              </label>
            </div>
          </div>
        </div>

        {/* Status & Assignment */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">管理情報</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ステータス</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries(CANDIDATE_STATUS_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">担当スタッフ</label>
              <select
                value={form.assignedStaff}
                onChange={(e) => setForm({ ...form, assignedStaff: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">選択してください</option>
                <option value="田中 美咲">田中 美咲</option>
                <option value="佐藤 健二">佐藤 健二</option>
                <option value="山本 花子">山本 花子</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">メモ</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="面談メモ・特記事項など..."
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3">
          <Link href="/candidates" className="border border-slate-200 text-slate-700 px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">
            キャンセル
          </Link>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            登録する
          </button>
        </div>
      </form>
    </div>
  );
}
