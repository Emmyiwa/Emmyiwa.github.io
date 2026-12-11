import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PROFILE } from '@/data/portfolio';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.title}`,
  description:
    'Portfolio of Emmanuel Oluwabusola Iwalewa, a Full-Stack Web (PHP, React, Next.js, MySQL) and Flutter Mobile Developer based in Lagos, Nigeria (UTC+1). Open to remote roles and international freelance projects.',
  keywords: [
    'Emmanuel Iwalewa',
    'Full-Stack Web Developer',
    'PHP Developer',
    'Flutter Developer',
    'React Developer',
    'Remote Software Developer Nigeria',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
