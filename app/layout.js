import "./globals.css";
import { AppStateProvider } from "@/components/AppStateProvider";
import HeaderNav from "@/components/HeaderNav";
import LockModal from "@/components/LockModal";
import ToastBanner from "@/components/ToastBanner";

export const metadata = {
  title: "Task Share Application(仮) | 業務標準化 & 定期報告ダッシュボード",
  description:
    "同じ作業でも人によって違う作業方法を、比較マトリクス・10秒クイック記録・30/60分定期報告ロックで可視化・形式知化するWebアプリ。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <AppStateProvider>
          <HeaderNav />
          <main className="page-container">{children}</main>
          <LockModal />
          <ToastBanner />
        </AppStateProvider>
      </body>
    </html>
  );
}
