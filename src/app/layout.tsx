import type { Metadata } from 'next';
import { Noto_Serif_KR } from 'next/font/google';
import './globals.css';

const notoSerifKr = Noto_Serif_KR({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-serif-kr',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '한양런 — 과거시험 보러 가는 길',
  description:
    '부산 동래에서 한양까지 영남대로 397km를 30일 안에 키로 앱 러닝 기록으로 완주하는 사극 챌린지.',
  openGraph: {
    title: '한양런 — 과거시험 보러 가는 길',
    description: '부산 동래에서 한양까지 영남대로 397km를 30일 안에 완주하라!',
    images: [{ url: '/images/hero.png', width: 1536, height: 1024, alt: '한양런 히어로' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={notoSerifKr.variable}>
      <body className="font-serif bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
