"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_MATRIX,
  INITIAL_MEMBERS,
  INITIAL_RECORDS,
  INITIAL_TODOS,
  INITIAL_WEEKLY_SUMMARY,
} from "@/data/mockData";

const STORAGE_KEY = "task-share-app-state-v1";

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [matrix, setMatrix] = useState(INITIAL_MATRIX);
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [todos, setTodos] = useState(INITIAL_TODOS);
  const [weeklySummary, setWeeklySummary] = useState(INITIAL_WEEKLY_SUMMARY);
  const [isLocked, setIsLocked] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.matrix)) setMatrix(parsed.matrix);
        if (Array.isArray(parsed.records)) setRecords(parsed.records);
        if (Array.isArray(parsed.members)) setMembers(parsed.members);
        if (Array.isArray(parsed.todos)) setTodos(parsed.todos);
        if (typeof parsed.weeklySummary === "string") {
          setWeeklySummary(parsed.weeklySummary);
        }
      }
    } catch {
      // Ignore malformed localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ matrix, records, members, todos, weeklySummary })
      );
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, matrix, records, members, todos, weeklySummary]);

  function showToast(message) {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  }

  function addQuickRecord({ processCode, baseTag, status, fact, thought }) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");

    const newRecord = {
      id: Date.now(),
      processCode,
      baseTag,
      status,
      fact: fact.trim(),
      thought: thought.trim(),
      helpful: 0,
      createdAt: `${hh}:${mm}`,
    };

    setRecords((prev) => [newRecord, ...prev]);

    setMatrix((prev) =>
      prev.map((row) => {
        if (row.code !== processCode) return row;
        const nextRow = { ...row };
        if (status === "confirmed") {
          nextRow.myRule = fact.trim();
          nextRow.confirmed = true;
        } else if (thought.trim()) {
          nextRow.gap = thought.trim();
          nextRow.confirmed = false;
        } else {
          nextRow.gap = fact.trim();
          nextRow.confirmed = false;
        }
        return nextRow;
      })
    );

    showToast(`[${processCode}] を記録し、比較マトリクスへ反映しました`);
  }

  function incrementHelpful(processCode) {
    setMatrix((prev) =>
      prev.map((row) =>
        row.code === processCode ? { ...row, helpful: row.helpful + 1 } : row
      )
    );
    showToast(`[${processCode}] のルールに「役に立った」を付けました`);
  }

  function submitLockCheckin({ processCode, hasTacit, note }) {
    const slotText = note.trim()
      ? `[${processCode}] ${note.trim()}`
      : `[${processCode}] 定期報告`;
    const slotSub = hasTacit ? "独自判断あり（共有済）" : "確定ルール";

    setMembers((prev) =>
      prev.map((member) => {
        if (member.id !== "me") return member;
        const nextSlots = [...member.slots];
        nextSlots[nextSlots.length - 1] = {
          type: hasTacit ? "tacit" : "confirmed",
          text: slotText,
          sub: slotSub,
        };
        return {
          ...member,
          status: "submitted",
          tacitCount: member.tacitCount + (hasTacit ? 1 : 0),
          slots: nextSlots,
        };
      })
    );

    setIsLocked(false);
    showToast("定期報告を完了し、ロックを解除しました（タイムライン反映済）");
  }

  function triggerDemoLock() {
    setIsLocked(true);
    setMembers((prev) =>
      prev.map((member) => {
        if (member.id !== "me") return member;
        const nextSlots = [...member.slots];
        nextSlots[nextSlots.length - 1] = {
          type: "locked",
          text: "ロック中",
          sub: "未入力",
        };
        return { ...member, status: "locked", slots: nextSlots };
      })
    );
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  function addTodo({ processCode, title }) {
    if (!title.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), processCode, title: title.trim(), done: false },
    ]);
    showToast("朝のToDoリストに追加しました");
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function resetDemoData() {
    setMatrix(INITIAL_MATRIX);
    setRecords(INITIAL_RECORDS);
    setMembers(INITIAL_MEMBERS);
    setTodos(INITIAL_TODOS);
    setWeeklySummary(INITIAL_WEEKLY_SUMMARY);
    setIsLocked(false);
    window.localStorage.removeItem(STORAGE_KEY);
    showToast("デモデータを初期状態に戻しました");
  }

  const value = {
    hydrated,
    matrix,
    records,
    members,
    todos,
    weeklySummary,
    setWeeklySummary,
    isLocked,
    toast,
    addQuickRecord,
    incrementHelpful,
    submitLockCheckin,
    triggerDemoLock,
    toggleTodo,
    addTodo,
    removeTodo,
    resetDemoData,
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
