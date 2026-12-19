"use client";

import { useState } from "react";
import { BASE_TAG_OPTIONS, PROCESS_OPTIONS } from "@/data/mockData";
import { useAppState } from "@/components/AppStateProvider";

export default function QuickRecordCard() {
  const { addQuickRecord, incrementHelpful, matrix } = useAppState();
  const [processCode, setProcessCode] = useState("シ");
  const [baseTag, setBaseTag] = useState("@B");
  const [status, setStatus] = useState("pending");
  const [fact, setFact] = useState("");
  const [thought, setThought] = useState("");

  const activeRow = matrix.find((row) => row.code === processCode);

  function handleSubmit(e) {
    e.preventDefault();
    if (!fact.trim()) return;
    addQuickRecord({ processCode, baseTag, status, fact, thought });
    setFact("");
    setThought("");
  }

  return (
    <section className="panel panel-record">
      <div className="panel-header panel-header-green">
        <span className="panel-dot panel-dot-green" />
        <h2>右エリア：10秒クイック記録カード（入力枠）</h2>
      </div>

      <form onSubmit={handleSubmit} className="record-form">
        <div className="form-row">
          <label htmlFor="rec-process">① 工程タグ（選択）</label>
          <select
            id="rec-process"
            className="input-control"
            value={processCode}
            onChange={(e) => setProcessCode(e.target.value)}
          >
            {PROCESS_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="rec-base">② 基準・人物タグ（選択）</label>
          <select
            id="rec-base"
            className="input-control"
            value={baseTag}
            onChange={(e) => setBaseTag(e.target.value)}
          >
            {BASE_TAG_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="rec-status">③ ステータス（選択）</label>
          <select
            id="rec-status"
            className={`input-control ${
              status === "pending" ? "select-pending" : "select-confirmed"
            }`}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="pending">？ 未確定（モヤモヤ）</option>
            <option value="confirmed">✓ 確定ルールへ昇格</option>
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="rec-fact">④ 事実（やったこと・差分）</label>
          <input
            id="rec-fact"
            type="text"
            className="input-control"
            value={fact}
            onChange={(e) => setFact(e.target.value)}
            placeholder="例：ファイル名に日付がないと差し戻しになる"
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="rec-thought">⑤ 思い・気づき（本音欄）</label>
          <textarea
            id="rec-thought"
            rows={3}
            className="input-control"
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="モヤモヤや納得感を自由に1〜2行で記述"
          />
        </div>

        <div className="record-actions">
          <button type="submit" className="btn-primary">
            + 10秒で記録する
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => incrementHelpful(processCode)}
          >
            ★ 役に立った ({activeRow?.helpful ?? 0})
          </button>
        </div>
        <p className="record-hint">
          登録すると左の比較マトリクスへ自動反映されます（ローカル保存・D1連携準備済）。
        </p>
      </form>
    </section>
  );
}
