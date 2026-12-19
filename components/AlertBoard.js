"use client";

import { useAppState } from "@/components/AppStateProvider";

function getEvaluationBadge(member) {
  if (member.weeklyAlerts >= 10 || member.monthlyAlerts > 30) {
    return {
      label: "人事面談対象",
      sub: member.monthlyAlerts > 30 ? "月30回超・週10回以上" : "週10回以上",
      className: "badge-danger",
    };
  }
  if (member.weeklyAlerts >= 8) {
    return {
      label: "イエローカード",
      sub: `あと${10 - member.weeklyAlerts}回で面談対象`,
      className: "badge-warn",
    };
  }
  return {
    label: "正常",
    sub: member.tacitCount > 0 ? "形式知貢献度：高" : "ルール遵守率100%",
    className: "badge-ok",
  };
}

export default function AlertBoard() {
  const { members } = useAppState();

  return (
    <section className="panel">
      <div className="panel-header panel-header-red">
        <span className="panel-dot panel-dot-red" />
        <h2>② リアルタイム未入力アラート公開ボード（全員閲覧可能）</h2>
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>担当者名</th>
              <th>現在の状態</th>
              <th>本日未入力</th>
              <th>今週累計</th>
              <th>今月累計</th>
              <th>人事評価ステータス</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => {
              const evalInfo = getEvaluationBadge(member);
              return (
                <tr key={member.id}>
                  <td className="font-bold">{member.name}</td>
                  <td>
                    {member.status === "locked" ? (
                      <span className="status-pill status-locked">
                        🔒 画面ロック中（14:30枠未入力）
                      </span>
                    ) : (
                      <span className="status-pill status-ok">
                        ✅ 入力済（14:30枠完了）
                      </span>
                    )}
                  </td>
                  <td className="text-center">{member.todayMiss}</td>
                  <td className="text-center font-bold">{member.weeklyAlerts}</td>
                  <td className="text-center">{member.monthlyAlerts}</td>
                  <td>
                    <span className={`eval-badge ${evalInfo.className}`}>
                      {evalInfo.label}（{evalInfo.sub}）
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
