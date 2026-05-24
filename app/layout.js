import './globals.css'
import { LangProvider } from '../lib/lang'
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export const metadata = {
  title: { default: 'Norivu — Koreanisches Restaurant Bonn', template: '%s | Norivu' },
  description: 'Authentische koreanische Küche in Bonn-Friesdorf. Bibimbap, Bulgogi, Mandu, Ramyon und mehr. Mo–Sa abends, Mo–Do mittags.',
  keywords: ['Koreanisches Restaurant Bonn', 'Korean food Bonn', 'Norivu', 'Bibimbap Bonn', 'Bulgogi Bonn', 'Bonn-Friesdorf'],
  openGraph: {
    title: 'Norivu — Koreanisches Restaurant Bonn',
    description: 'Authentische koreanische Küche in Bonn-Friesdorf.',
    url: 'https://norivu.de', siteName: 'Norivu', locale: 'de_DE', type: 'website',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://norivu.de' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Restaurant',
          name: 'Norivu', servesCuisine: 'Korean',
          description: 'Koreanisches Restaurant in Bonn-Friesdorf',
          telephone: '+49 228 4468 1555',
          address: { '@type': 'PostalAddress', streetAddress: 'Hochkreuzallee 75', addressLocality: 'Bonn', postalCode: '53175', addressRegion: 'Nordrhein-Westfalen', addressCountry: 'DE' },
          openingHoursSpecification: [
            { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '18:00', closes: '22:00' },
            { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday'], opens: '12:00', closes: '14:00' },
          ],
          url: 'https://norivu.de', priceRange: '€€',
        })}} />
      </head>
      <body>
        <LangProvider>
          <a href="#main" className="skip-link">Zum Inhalt springen</a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  )
}
