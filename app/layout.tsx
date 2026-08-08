import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { company } from '@/lib/content';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  themeColor: '#0066CC',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://coopstarexpress.com.br'),
  title: {
    default: `${company.name} — Entregas e coletas 24h em São Paulo`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  keywords: [
    'moto frete São Paulo',
    'entregas 24h',
    'coleta e entrega',
    'delivery SP',
    'coopstar express',
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://coopstarexpress.com.br',
    siteName: company.name,
    title: `${company.name} — Entregas 24h em São Paulo`,
    description: company.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: company.name,
    description: company.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: company.name,
  description: company.description,
  telephone: company.phoneTel,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    postalCode: company.address.zip,
    addressCountry: company.address.country,
  },
  openingHours: 'Mo-Su 00:00-23:59',
  priceRange: '$$',
  areaServed: { '@type': 'City', name: 'São Paulo' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster position="top-right" richColors closeButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
