"use client";

import AlertBoard from "@/components/AlertBoard";
import TimelineGrid from "@/components/TimelineGrid";
import WeeklyAlertChart from "@/components/WeeklyAlertChart";
import { useAppState } from "@/components/AppStateProvider";

export default function TimelinePage() {
  const { triggerDemoLock } = useAppState();

  return (
    <div className="stack-lg">
      <div className="hero-bar">
        <div>
          <h1 className="page-title">
            【画面②】30〜60分間隔 強制タイムライン &amp; 未入力アラート・人事評価連携
          </h1>
          <p className="page-subtitle">
            個人への抱え込みを仕組みで防止。未入力時は画面ロック＋公開アラート＋週10回で上司指導・月30回超で人事面談へ自動連携。
          </p>
        </div>
        <button type="button" className="btn-lock-demo" onClick={triggerDemoLock}>
          🔒 画面ロックを体験する
        </button>
      </div>

      <section className="panel panel-info">
        <div className="spec-strip">
          <div className="spec-item">
            <span className="spec-label">トリガー条件</span>
            <strong>30分（または60分）経過</strong>
          </div>
          <div className="spec-item">
            <span className="spec-label">画面制御</span>
            <strong>入力完了まで他ページ遷移不可</strong>
          </div>
          <div className="spec-item">
            <span className="spec-label">所要時間</span>
            <strong>平均 3〜5秒（選択式）</strong>
          </div>
          <div className="spec-item">
            <span className="spec-label">エスカレーション</span>
            <strong>週10回：指導 / 月30回超：人事面談</strong>
          </div>
        </div>
      </section>

      <AlertBoard />
      <TimelineGrid />
      <WeeklyAlertChart />
    </div>
  );
}
