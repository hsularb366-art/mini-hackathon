"use client";

import { useAppState } from "@/components/AppStateProvider";

export default function WeeklyAlertChart() {
  const { members } = useAppState();
  const maxVal = Math.max(
    12,
    ...members.flatMap((m) => [m.weeklyAlerts, m.tacitCount])
  );

  return (
    <section className="panel">
      <div className="panel-header">
        <span className="panel-dot" />
        <h2>④ 週次アラート集計 &amp; 人事評価・面談判定テーブル（自動判定）</h2>
      </div>

      <div className="weekly-grid">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>担当者</th>
                <th>月</th>
                <th>火</th>
                <th>水</th>
                <th>木</th>
                <th>金</th>
                <th>週間合計</th>
                <th>面談判定（10回以上）</th>
                <th>独自ルール数</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => {
                const isHR = member.weeklyAlerts >= 10;
                const isWarn = !isHR && member.weeklyAlerts >= 8;
                return (
                  <tr key={member.id}>
                    <td className="font-bold">{member.name}</td>
                    {member.dailyDays.map((count, idx) => (
                      <td key={idx} className="text-center">
                        {count}
                      </td>
                    ))}
                    <td className="text-center font-bold">{member.weeklyAlerts}</td>
                    <td>
                      <span
                        className={`eval-badge ${
                          isHR
                            ? "badge-danger"
                            : isWarn
                            ? "badge-warn"
                            : "badge-ok"
                        }`}
                      >
                        {isHR ? "人事面談対象" : isWarn ? "注意（10回未満）" : "正常"}
                      </span>
                    </td>
                    <td className="text-center">{member.tacitCount}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="chart-box">
          <div className="chart-title">週間アラート回数 &amp; 独自ルール抱え込み数</div>
          <div className="chart-bars">
            {members.map((member) => (
              <div key={member.id} className="chart-group">
                <div className="bar-pair">
                  <div
                    className="bar bar-alert"
                    style={{
                      height: `${Math.max(4, (member.weeklyAlerts / maxVal) * 140)}px`,
                    }}
                    title={`週間アラート: ${member.weeklyAlerts}回`}
                  >
                    <span className="bar-val">{member.weeklyAlerts}</span>
                  </div>
                  <div
                    className="bar bar-tacit"
                    style={{
                      height: `${Math.max(4, (member.tacitCount / maxVal) * 140)}px`,
                    }}
                    title={`独自ルール: ${member.tacitCount}件`}
                  >
                    <span className="bar-val">{member.tacitCount}</span>
                  </div>
                </div>
                <div className="chart-label">{member.name.replace("（先輩）", "").replace("（同僚）", "")}</div>
              </div>
            ))}
          </div>
          <div className="chart-legend">
            <span><i className="legend-dot bar-alert" />週間アラート合計</span>
            <span><i className="legend-dot bar-tacit" />独自ルール抱え込み件数</span>
          </div>
        </div>
      </div>
    </section>
  );
}
