import type { Metadata } from 'next';
import { DM_Sans, Inter } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/config/site';
import { THEME_CONFIG } from '@/config/theme';
import { Footer, Navbar } from '@/components/layout';
import {
  CookieBanner,
  CookieConsentProvider,
  CookieSettingsModal,
} from '@/components/cookies';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-dm-sans',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  icons: { icon: SITE_CONFIG.favicon },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased selection:bg-brand-lime selection:text-brand-darkbg">
        <CookieConsentProvider>
          <Navbar />
          <main className={`${THEME_CONFIG.layout.mainTopPaddingClass} min-h-screen`}>
            {children}
          </main>
          <Footer />
          <CookieBanner />
          <CookieSettingsModal />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
