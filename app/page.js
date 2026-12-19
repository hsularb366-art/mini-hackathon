"use client";

import ComparisonMatrix from "@/components/ComparisonMatrix";
import QuickRecordCard from "@/components/QuickRecordCard";
import { useAppState } from "@/components/AppStateProvider";

export default function HomePage() {
  const { weeklySummary, setWeeklySummary, records, resetDemoData } =
    useAppState();

  return (
    <div className="stack-lg">
      <div className="hero-bar">
        <div>
          <h1 className="page-title">
            【画面①】ホームダッシュボード（工程別比較マトリクス &amp; 10秒クイック記録）
          </h1>
          <p className="page-subtitle">
            左側の「比較マトリクス」で誰基準か・差分を0秒で確認し、右側の「クイック記録カード」で事実と気づきを10秒で蓄積する1画面構成。
          </p>
        </div>
        <button type="button" className="btn-ghost" onClick={resetDemoData}>
          デモデータを初期化
        </button>
      </div>

      <div className="dashboard-grid">
        <ComparisonMatrix />
        <QuickRecordCard />
      </div>

      <section className="panel panel-amber">
        <div className="panel-header panel-header-amber">
          <span className="panel-dot panel-dot-amber" />
          <h2>週末5分の「1行まとめ（振り返り枠）」</h2>
        </div>
        <div className="summary-body">
          <textarea
            rows={2}
            className="input-control summary-input"
            value={weeklySummary}
            onChange={(e) => setWeeklySummary(e.target.value)}
            aria-label="週末5分の1行まとめ"
          />
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <span className="panel-dot" />
          <h2>最近のクイック記録ログ（{records.length}件）</h2>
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
                  {rec.status === "confirmed" ? "✓ 確定ルール" : "？ 未確定"}
                </span>
                <span className="log-time">{rec.createdAt}</span>
              </div>
              <div className="record-log-fact">{rec.fact}</div>
              {rec.thought && (
                <div className="record-log-thought">気づき：{rec.thought}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
