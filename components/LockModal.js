"use client";

import { useState } from "react";
import { PROCESS_OPTIONS } from "@/data/mockData";
import { useAppState } from "@/components/AppStateProvider";

export default function LockModal() {
  const { isLocked, submitLockCheckin } = useAppState();
  const [processCode, setProcessCode] = useState("シ");
  const [hasTacit, setHasTacit] = useState(false);
  const [note, setNote] = useState("");

  if (!isLocked) return null;

  function handleSubmit(e) {
    e.preventDefault();
    submitLockCheckin({ processCode, hasTacit, note });
    setNote("");
  }

  return (
    <div
      className="lock-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lock-modal-title"
    >
      <div className="lock-card">
        <div className="lock-banner">
          <span>🔒 定期報告の時間です（入力完了まで他ページへ移動できません）</span>
        </div>

        <div className="lock-body">
          <h2 id="lock-modal-title" className="lock-title">
            3秒クイック報告（14:30〜15:00枠）
          </h2>
          <p className="lock-desc">
            送信と同時に全員のタイムラインへ公開され、画面ロックが解除されます。
            <br />
            未入力のまま放置すると<strong>公開アラート</strong>に加算されます（週10回で上司指導 / 月30回超で人事面談）。
          </p>

          <form onSubmit={handleSubmit} className="lock-form">
            <div className="lock-field">
              <span className="lock-label">① いま取り組んでいる工程（1タップ）</span>
              <div className="chip-grid">
                {PROCESS_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    className={`chip-btn ${
                      processCode === opt.code ? "chip-btn-active" : ""
                    }`}
                    onClick={() => setProcessCode(opt.code)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lock-field">
              <span className="lock-label">
                ② 独自判断・例外対応はありましたか？（1タップ）
              </span>
              <div className="toggle-row">
                <button
                  type="button"
                  className={`toggle-btn ${!hasTacit ? "toggle-btn-safe" : ""}`}
                  onClick={() => setHasTacit(false)}
                >
                  なし（公式・確定ルール通り）
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${hasTacit ? "toggle-btn-warn" : ""}`}
                  onClick={() => setHasTacit(true)}
                >
                  あり（暗黙知・独自対応）
                </button>
              </div>
            </div>

            <div className="lock-field">
              <label htmlFor="lock-note" className="lock-label">
                ③ 一言メモ（任意・15文字まで）
              </label>
              <input
                id="lock-note"
                type="text"
                maxLength={15}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="例：日付入りCSVで保存"
                className="input-control"
              />
            </div>

            <button type="submit" className="btn-primary btn-full">
              ✅ 送信してロックを解除する
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
