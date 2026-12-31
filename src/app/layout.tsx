import type { Metadata } from 'next';
import { Baloo_Chettan_2, Inter, Noto_Sans_Malayalam } from 'next/font/google';
import { metadataContent, site } from '@/data/site';
import './globals.css';

const baloo = Baloo_Chettan_2({
  subsets: ['latin'],
  variable: '--font-baloo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const malayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam'],
  variable: '--font-malayalam',
  display: 'swap',
  preload: false,
});

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const inferredSiteUrl = vercelHost
  ? (vercelHost.startsWith('http') ? vercelHost : `https://${vercelHost}`)
  : undefined;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? inferredSiteUrl
  ?? 'https://midhula-farm-hut.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: metadataContent.title,
  description: metadataContent.description,
  icons: {
    icon: '/assets/logo/logo-icon.png',
  },
  openGraph: {
    title: metadataContent.title,
    description: metadataContent.description,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/assets/og-image.jpg',
        width: 1200,
        height: 630,
        alt: metadataContent.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: metadataContent.title,
    description: metadataContent.description,
    images: ['/assets/og-image.jpg'],
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.name,
  description: metadataContent.description,
  telephone: site.whatsappDisplay,
  address: {
    '@type': 'PostalAddress',
    ...site.addressSchema,
  },
  sameAs: [site.instagramUrl],
  ...(siteUrl ? { url: siteUrl } : {}),
  ...(siteUrl ? { image: new URL('/assets/og-image.jpg', siteUrl).toString() } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${baloo.variable} ${inter.variable} ${malayalam.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
