import { Bricolage_Grotesque } from "next/font/google";
import Header from "../components/site/Header";
import Footer from "../components/site/Footer";
import "./globals.css";
import "./site.css";
import StyledComponentsRegistry from '../lib/registry';
import GoogleSearchConsole from '../components/GoogleSearchConsole';
import { generateStructuredData } from '../lib/seo';


const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
});


export const metadata = {
  metadataBase: new URL("https://ecommezzo.com"),
  title: "Effiziente E-Commerce Systeme & Marketplace Lösungen für Ihr Business | ecommezzo",
  description: "Professionelle E-Commerce Lösungen, Digital Marketing und Web Design für nachhaltiges Business-Wachstum. Shopify Experts mit über 5 Jahren Erfahrung.",
  keywords: "E-Commerce, Shopify, Digital Marketing, Web Design, Online Shop, Marketplace, Business Lösungen, Google Analytics, SEO, Conversion Optimierung",
  authors: [{ name: "ecommezzo" }],
  creator: "ecommezzo",
  publisher: "ecommezzo",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/Ecommezzo-Logo.png',
    shortcut: '/Ecommezzo-Logo.png',
    apple: '/Ecommezzo-Logo.png',
  },
  openGraph: {
    title: "Effiziente E-Commerce Systeme & Marketplace Lösungen für Ihr Business | ecommezzo",
    description: "Professionelle E-Commerce Lösungen, Digital Marketing und Web Design für nachhaltiges Business-Wachstum.",
    type: "website",
    url: "https://ecommezzo.com",
    siteName: "ecommezzo",
    images: [
      {
        url: "https://ecommezzo.com/Ecommezzo-Logo.png",
        width: 1200,
        height: 630,
        alt: "ecommezzo - E-Commerce Solutions",
      },
    ],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Effiziente E-Commerce Systeme & Marketplace Lösungen für Ihr Business | ecommezzo",
    description: "Professionelle E-Commerce Lösungen, Digital Marketing und Web Design für nachhaltiges Business-Wachstum.",
    images: ["https://ecommezzo.com/Ecommezzo-Logo.png"],
  },
  alternates: {
    canonical: "./",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION_CODE,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/Ecommezzo-Logo.png" />
        <link rel="shortcut icon" href="/Ecommezzo-Logo.png" />
        <link rel="apple-touch-icon" href="/Ecommezzo-Logo.png" />
        <GoogleSearchConsole GSC_VERIFICATION_CODE={process.env.NEXT_PUBLIC_GSC_VERIFICATION_CODE} />
        
        {/* Google Analytics - Manuel Etiket */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-3TVCJVTXYB"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-3TVCJVTXYB');
            `,
          }}
        />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateStructuredData()),
          }}
        />
      </head>
      <body className={`${bricolage.variable} antialiased`} suppressHydrationWarning>
        <StyledComponentsRegistry>
          <Header />
          {children}
          <Footer />
        </StyledComponentsRegistry>
        
        {/* Görsel koruma scripti - Image protection script - Sadece event listener'lar kullanır, DOM'a attribute eklemez */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Hydration sonrası çalışması için setTimeout kullan
                if (typeof window !== 'undefined') {
                  setTimeout(function() {
                    // Context menu engelleme
                    document.addEventListener('contextmenu', function(e) {
                      if (e.target.tagName === 'IMG' || e.target.tagName === 'IMAGE' || e.target.tagName === 'VIDEO') {
                        e.preventDefault();
                        return false;
                      }
                    }, false);
                    
                    // Sürükle-bırak engelleme
                    document.addEventListener('dragstart', function(e) {
                      if (e.target.tagName === 'IMG' || e.target.tagName === 'IMAGE' || e.target.tagName === 'VIDEO') {
                        e.preventDefault();
                        return false;
                      }
                    }, false);
                  }, 100);
                }
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
