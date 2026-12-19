import "./globals.css";

export const metadata = {
  title: "はじめてのWeb公開 | SUPROUT ミニハッカソン",
  description: "Next.jsで作った、午前の実習ページです。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
