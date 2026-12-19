"use client";

import { useState } from "react";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import QuickRecordCard from "@/components/QuickRecordCard";
import { useAppState } from "@/components/AppStateProvider";

const TEXT = {
  ja: {
    title: "【画面①】ホームダッシュボード（工程別比較マトリクス & 10秒クイック記録）",
    subtitle:
      "左側の「比較マトリクス」で誰基準か・差分を0秒で確認し、右側の「クイック記録カード」で事実と気づきを10秒で蓄積する1画面構成。",
    resetBtn: "デモデータを初期化",
    summaryTitle: "週末5分の「1行まとめ（振り返り枠）」",
    summaryAria: "週末5分の1行まとめ",
    recentLogTitle: (count) => `最近のクイック記録ログ（${count}件）`,
    confirmed: "✓ 確定ルール",
    unconfirmed: "？ 未確定",
    thoughtPrefix: "気づき：",
  },
  en: {
    title: "Screen 1: Home Dashboard (Process Matrix & 10-Sec Quick Record)",
    subtitle:
      "Check whose standard and differences in 0 seconds on the left matrix, and log facts & insights in 10 seconds on the right card.",
    resetBtn: "Reset Demo Data",
    summaryTitle: "Weekend 5-Min One-Line Summary (Reflection)",
    summaryAria: "Weekend 5-min one-line summary",
    recentLogTitle: (count) => `Recent Quick Record Log (${count})`,
    confirmed: "✓ Confirmed Rule",
    unconfirmed: "? Unconfirmed",
    thoughtPrefix: "Insight: ",
  },
};

export default function HomePage() {
  const { weeklySummary, setWeeklySummary, records, resetDemoData } =
    useAppState();
  const [lang, setLang] = useState("ja");
  const t = TEXT[lang];

  return (
    <div className="stack-lg">
      <div className="hero-bar">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{t.subtitle}</p>
        </div>

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setLang(lang === "ja" ? "en" : "ja")}
          >
            {lang === "ja" ? "🌐 English" : "🌐 日本語"}
          </button>
          <button type="button" className="btn-ghost" onClick={resetDemoData}>
            {t.resetBtn}
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <ComparisonMatrix lang={lang} />
        <QuickRecordCard lang={lang} />
      </div>

      <section className="panel panel-amber">
        <div className="panel-header panel-header-amber">
          <span className="panel-dot panel-dot-amber" />
          <h2>{t.summaryTitle}</h2>
        </div>
        <div className="summary-body">
          <textarea
            rows={2}
            className="input-control summary-input"
            value={weeklySummary}
            onChange={(e) => setWeeklySummary(e.target.value)}
            aria-label={t.summaryAria}
          />
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <span className="panel-dot" />
          <h2>{t.recentLogTitle(records.length)}</h2>
        </div>
        <div className="record-log-list">
          {records.map((rec) => (
            <div key={rec.id} className="record-log-item">
              <div className="record-log-meta">
                <span className="proc-tag">[{rec.processCode}]</span>
                <span className="tag-chip">{rec.baseTag}</span>
                <span
                  className={`eval-badge ${
                    rec.status === "confirmed" ? "badge-ok" : "badge-warn"
                  }`}
                >
                  {rec.status === "confirmed" ? t.confirmed : t.unconfirmed}
                </span>
                <span className="log-time">{rec.createdAt}</span>
              </div>
              <div className="record-log-fact">{rec.fact}</div>
              {rec.thought && (
                <div className="record-log-thought">
                  {t.thoughtPrefix}
                  {rec.thought}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
