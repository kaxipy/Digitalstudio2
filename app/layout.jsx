import './globals.css';
import Providers from '@/components/Providers';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Effects from '@/components/Effects';
import { SITE_URL, BRAND, PHONE_DISPLAY } from '@/lib/config';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ვებსაიტის დამზადება რუსთავში | Digital Studio',
    template: `%s | ${BRAND}`,
  },
  description: 'თანამედროვე ვებსაიტები ბიზნესისთვის რუსთავსა და თბილისში — მზადაა 24–48 საათში. Websites for local businesses in Georgia.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    title: 'Digital Studio — ვებსაიტები ბიზნესისთვის',
    description: 'თანამედროვე ვებსაიტები თქვენი ბიზნესისთვის 48 საათში.',
    url: SITE_URL,
  },
  verification: { google: 'RlLwzltvepQNZ6_rbJ3nANM5PfHX-zApD7n-gn71XP4' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: BRAND,
  url: SITE_URL,
  telephone: PHONE_DISPLAY.replace(/\s/g, ''),
  areaServed: ['Rustavi', 'Tbilisi', 'Georgia'],
  address: { '@type': 'PostalAddress', addressLocality: 'Rustavi', addressCountry: 'GE' },
};

// Sets the saved theme before the page paints, so there is no flash.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="ka" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;700;800&family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{'.reveal,.rise{opacity:1!important;transform:none!important;animation:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <Effects />
          <Header />
          <main id="top">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
