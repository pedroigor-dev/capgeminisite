import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Capgemini Careers - Application Form',
  description: 'Apply for positions at Capgemini',
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0070AD',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/Capgemini-Symbol.svg" type="image/svg+xml" sizes="16x16" />
        <link rel="shortcut icon" href="/Capgemini-Symbol.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/Capgemini-Symbol.svg" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
