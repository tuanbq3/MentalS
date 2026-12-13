import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'MentalS — Người bạn đồng hành tâm lý học đường',
  description: 'Nền tảng hỗ trợ sức khỏe tinh thần học đường an toàn, riêng tư và thân thiện.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${plusJakarta.className} min-h-screen bg-[#FAF9F6] text-[#1E293B] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
