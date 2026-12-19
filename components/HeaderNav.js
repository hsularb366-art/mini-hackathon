"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppState } from "@/components/AppStateProvider";

export default function HeaderNav() {
  const pathname = usePathname();
  const { triggerDemoLock, members } = useAppState();
  const lockedCount = members.filter((m) => m.status === "locked").length;

  const navItems = [
    { href: "/", label: "比較マトリクス" },
    { href: "/timeline", label: `タイムライン・公開アラート (${lockedCount})` },
    { href: "/todo", label: "就業前ToDo" },
  ];

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="brand">
          <span className="brand-badge">TS</span>
          <div>
            <div className="brand-title">Task Share Application(仮)</div>
            <div className="brand-sub">
              同じ作業でも人によって違う手順を、10秒記録と定期報告で可視化
            </div>
          </div>
        </div>

        <nav className="nav-links" aria-label="メインナビゲーション">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "nav-link-active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="btn-lock-demo"
          onClick={triggerDemoLock}
        >
          🔒 ロックをテスト
        </button>
      </div>
    </header>
  );
}
