import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'The Digital World: Latest Guides & Insights on Digital Services',
  description:
    'Explore the latest guides, tips, and insights on digital services. Stay updated with expert advice, tutorials, and trends to help you navigate the ever-evolving digital world.',
  keywords:
    'cheap discord server boosts, discord server boosts, discord boosts, discord boost provider, affordable discord boosts, discord server boost, cheap boosts, discord boosts',
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any', type: 'image/png' }],
    apple: [{ url: '/favicon.ico', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'The Digital World: Latest Guides & Insights on Digital Services',
    description:
      'Explore the latest guides, tips, and insights on digital services. Stay updated with expert advice, tutorials, and trends to help you navigate the ever-evolving digital world.',
    siteName: 'The Digital World',
  },
  twitter: {
    card: 'summary',
    title: 'The Digital World: Latest Guides & Insights on Digital Services',
    description:
      'Explore the latest guides, tips, and insights on digital services. Stay updated with expert advice, tutorials, and trends to help you navigate the ever-evolving digital world.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: 'https://thedigitalworld.me',
    name: 'The Digital World',
    alternateName: 'The Digital World',
    description:
      'Explore the latest guides, tips, and insights on digital services. Stay updated with expert advice, tutorials, and trends to help you navigate the ever-evolving digital world.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://thedigitalworld.me/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon.ico" />
        <meta name="msapplication-TileImage" content="/favicon.ico" />
        <meta name="msapplication-TileColor" content="#ffffff" />

        <meta property="og:site_name" content="The Digital World" />
        <meta name="application-name" content="The Digital World" />
        <meta name="theme-color" content="#ffffff" />

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}