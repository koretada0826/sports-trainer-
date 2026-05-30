import "./globals.css";
import type { Metadata, Viewport } from "next";
import { BottomNav } from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  title: "NSCA-CPT QUEST PRO",
  description:
    "NSCA-CPT合格を目指す視覚型・RPG型・深掘り学習Webアプリ(オリジナル教材)",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen pb-20">
        <main className="max-w-2xl mx-auto px-4 py-6">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
