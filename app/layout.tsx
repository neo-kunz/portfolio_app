import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "홍길동 - 프론트엔드 개발자 포트폴리오",
  description: "사용자 경험을 최우선으로 생각하는 프론트엔드 개발자 홍길동의 포트폴리오입니다. React, Next.js, TypeScript 전문.",
  keywords: ["프론트엔드", "개발자", "포트폴리오", "React", "Next.js", "TypeScript", "웹개발"],
  authors: [{ name: "홍길동" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://example.com",
    title: "홍길동 - 프론트엔드 개발자 포트폴리오",
    description: "사용자 경험을 최우선으로 생각하는 프론트엔드 개발자 홍길동의 포트폴리오입니다.",
    siteName: "홍길동 Portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
