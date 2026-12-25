import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SITE_TITLE = 'Ivory Events | Event Management & Decoration in Badlapur';
const SITE_DESCRIPTION =
  'Celebrate with Ivory Events in Katrap, Badlapur East. Custom birthday decor, baby showers, engagement setups, mehndi decor, and floral styling. Rated 5.0★ on Google (44 reviews).';
const APP_URL = process.env.APP_URL || undefined;

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Ivory Events',
    'Ivory Events Badlapur',
    'event management Badlapur',
    'birthday decoration Katrap Badlapur',
    'baby shower decor Badlapur East',
    'engagement decoration Badlapur',
    'mehndi setup Badlapur',
    'balloon and floral decor Badlapur',
  ],
  ...(APP_URL ? { metadataBase: new URL(APP_URL) } : {}),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'Ivory Events',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Ivory Events',
  description: SITE_DESCRIPTION,
  telephone: '+91-91302-03142',
  founder: {
    '@type': 'Person',
    name: 'Reshma Jade',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Pratik Bungalow, Badlapur - Katai Rd, opposite Croma, Katrap',
    addressLocality: 'Badlapur East',
    addressRegion: 'Maharashtra',
    postalCode: '421503',
    addressCountry: 'IN',
  },
  areaServed: ['Badlapur East', 'Badlapur', 'Katrap', 'Ambernath', 'Thane'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:00',
      closes: '22:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '44',
    bestRating: '5',
    worstRating: '1',
  },
  priceRange: '₹₹',
  ...(APP_URL ? { url: APP_URL } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-white font-sans text-[#1F2937] antialiased selection:bg-[#FDECEC] selection:text-[#1F2937]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
        {children}
      </body>
    </html>
  );
}
