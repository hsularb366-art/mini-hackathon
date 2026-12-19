"use client";

import { useAppState } from "@/components/AppStateProvider";

export default function ComparisonMatrix() {
  const { matrix } = useAppState();

  return (
    <section className="panel">
      <div className="panel-header">
        <span className="panel-dot" />
        <h2>左エリア：工程 × 人物 比較マトリクス（自動整理ビュー）</h2>
      </div>
      <div className="table-scroll">
        <table className="matrix-table">
          <thead>
            <tr>
              <th>作業工程</th>
              <th>公式・システム仕様（@ル）</th>
              <th>Aさん流（@A）</th>
              <th>Bさん流（@B）</th>
              <th>マイ確定ルール（✓）</th>
              <th>地雷・差分ポイント</th>
            </tr>
          </thead>
          <tbody>
            {matrix.map((row) => (
              <tr key={row.code}>
                <td className="matrix-process">
                  <span className="proc-tag">[{row.code}]</span> {row.name}
                </td>
                <td>{row.official}</td>
                <td>{row.personA}</td>
                <td>{row.personB}</td>
                <td className={row.confirmed ? "cell-confirmed" : "cell-pending"}>
                  {row.confirmed ? "✓ " : "？ "}
                  {row.myRule}
                </td>
                <td className="cell-gap">{row.gap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
