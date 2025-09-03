import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DR Editors - Professional Photography Studio | Wedding & Portrait Photography',
  description: 'DR Editors - Capturing Moments, Creating Memories. Professional wedding, portrait, fashion and event photography services. Book your session today.',
  keywords: 'wedding photography, portrait photography, fashion photography, event photography, professional photographer, DR Editors',
  authors: [{ name: 'DR Editors' }],
  openGraph: {
    title: 'DR Editors - Professional Photography Studio',
    description: 'Capturing Moments, Creating Memories - Professional photography services for weddings, portraits, fashion and events.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DR Editors - Professional Photography Studio',
    description: 'Capturing Moments, Creating Memories - Professional photography services.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}