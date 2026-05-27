import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Muhammad Sibt e Hassan | Future Web Beast',
  description: '16-year-old passionate learner exploring web development, design, AI, and modern technologies. Portfolio of Muhammad Sibt e Hassan.',
  keywords: ['Muhammad Sibt e Hassan', 'web developer', 'portfolio', 'tech enthusiast', 'future developer'],
  authors: [{ name: 'Muhammad Sibt e Hassan' }],
  openGraph: {
    title: 'Muhammad Sibt e Hassan | Future Web Beast',
    description: '16-year-old passionate learner exploring web development, design, AI, and modern technologies.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
