import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "爪爪泡泡 Pet Spa",
  description: "爪爪泡泡宠物洗护店，提供精致洗护、毛发护理、除味清洁与会员服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
