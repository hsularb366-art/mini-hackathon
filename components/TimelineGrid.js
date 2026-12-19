"use client";

import { TIME_SLOTS } from "@/data/mockData";
import { useAppState } from "@/components/AppStateProvider";

export default function TimelineGrid() {
  const { members } = useAppState();

  return (
    <section className="panel">
      <div className="panel-header panel-header-green">
        <span className="panel-dot panel-dot-green" />
        <h2>③ 自動生成タイムライン（30分刻み業務可視化 &amp; 暗黙知の形式知化ログ）</h2>
      </div>
      <div className="table-scroll">
        <table className="timeline-table">
          <thead>
            <tr>
              <th>担当者</th>
              {TIME_SLOTS.map((slot) => (
                <th key={slot}>{slot}</th>
              ))}
              <th>独自判断・暗黙知</th>
              <th>形式知化率</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => {
              const validCount = member.slots.filter(
                (s) => s.type !== "alert" && s.type !== "locked"
              ).length;
              const rate = Math.round((validCount / member.slots.length) * 100);
              return (
                <tr key={member.id}>
                  <td className="font-bold sticky-col">{member.name}</td>
                  {member.slots.map((slot, idx) => (
                    <td key={`${member.id}-${idx}`} className={`slot-${slot.type}`}>
                      <div className="slot-main">{slot.text}</div>
                      <div className="slot-sub">{slot.sub}</div>
                    </td>
                  ))}
                  <td className="text-center font-bold">{member.tacitCount}</td>
                  <td className="text-center font-bold">{rate}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
