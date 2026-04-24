import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aries 快速上手指南",
  description: "从注册账号到开始使用 AI 工具，5 分钟完成全部配置",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
