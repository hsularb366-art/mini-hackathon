"use client";

import { useState } from "react";
import { PROCESS_OPTIONS } from "@/data/mockData";
import { useAppState } from "@/components/AppStateProvider";

export default function TodoPage() {
  const { todos, toggleTodo, addTodo, removeTodo } = useAppState();
  const [processCode, setProcessCode] = useState("前");
  const [title, setTitle] = useState("");

  const doneCount = todos.filter((t) => t.done).length;
  const progress = todos.length ? Math.round((doneCount / todos.length) * 100) : 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo({ processCode, title });
    setTitle("");
  }

  return (
    <div className="stack-lg">
      <div className="hero-bar">
        <div>
          <h1 className="page-title">
            【画面③】就業前ToDoリスト（外出先・スマホ対応）
          </h1>
          <p className="page-subtitle">
            就業前にアプリ使用者全員が「今日やるべきこと」をプルダウン＆クリックで宣言。報告漏れや認識ズレを防ぎます。
          </p>
        </div>
        <div className="progress-pill">
          完了 {doneCount} / {todos.length}（{progress}%）
        </div>
      </div>

      <section className="panel">
        <div className="panel-header">
          <span className="panel-dot" />
          <h2>今日の作業を追加（1クリック入力）</h2>
        </div>
        <form onSubmit={handleSubmit} className="todo-form">
          <select
            className="input-control todo-select"
            value={processCode}
            onChange={(e) => setProcessCode(e.target.value)}
            aria-label="工程を選択"
          >
            {PROCESS_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            className="input-control todo-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="今日必ずやる作業を入力（例：日付プレフィックス確認）"
            required
          />
          <button type="submit" className="btn-primary">
            + 追加
          </button>
        </form>
      </section>

      <section className="panel">
        <div className="panel-header panel-header-green">
          <span className="panel-dot panel-dot-green" />
          <h2>本日のToDo一覧</h2>
        </div>
        <div className="todo-list">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.done ? "todo-item-done" : ""}`}
            >
              <label className="todo-check">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className="proc-tag">[{todo.processCode}]</span>
                <span className="todo-title">{todo.title}</span>
              </label>
              <button
                type="button"
                className="todo-delete"
                onClick={() => removeTodo(todo.id)}
                aria-label="削除"
              >
                削除
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
