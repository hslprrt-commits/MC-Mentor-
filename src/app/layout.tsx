
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MC Mentor | Minecraft Academy",
  description:
    "منصة تعليم إدارة سيرفرات Minecraft وتطوير مهاراتك.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
