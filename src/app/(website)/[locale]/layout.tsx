import { Tajawal, IBM_Plex_Sans_Arabic, Amiri } from 'next-intl'; // Using Google Fonts via Next.js
import { Tajawal as TajawalFont, IBM_Plex_Sans_Arabic as IBMPlex, Amiri as AmiriFont } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import "@/app/globals.css";

// Tajawal closely mirrors the clean terminals and geometric balance of your logo
const tajawal = TajawalFont({
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '700', '800', '900'],
  variable: '--font-tajawal',
});

// IBM Plex Sans Arabic provides an ultra-premium, readable feel for body text
const ibmPlex = IBMPlex({
  subsets: ['arabic', 'latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  variable: '--font-ibm-plex',
});

// Amiri remains the best choice for a "Classic" serif if needed for decorative headers
const amiri = AmiriFont({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();
  const isRtl = locale === 'ar';

  return (
    <html lang={locale} dir={isRtl ? 'rtl' : 'ltr'} className="scroll-smooth">
      <body 
        className={`
          ${tajawal.variable} 
          ${ibmPlex.variable} 
          ${amiri.variable} 
          font-tajawal 
          antialiased 
          bg-white 
          text-slate-900 
          selection:bg-[#8C1616] 
          selection:text-white
        `}
      >
        <NextIntlClientProvider messages={messages}>
          <div className="relative flex min-h-screen flex-col">
            {children}
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}