//frontend/app/layout.js
import Footer from "@/frontend/components/layout/Footer";
import "./globals.css";
import Navbar from "@/frontend/components/layout/Navbar";
import { JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import ErrorBoundary from "@/frontend/components/fallbacks/ErrorBoundary";
import HighPriorityFallback from "@/frontend/components/fallbacks/HighPriorityFallback";
import StarsBackground from "@/frontend/components/backgrounds/StarsBackground";
import LoadingOverlay from "@/frontend/components/LoadingOverlay";
import ImagePreloader from "@/frontend/components/providers/ImagePreloader";
import PortfolioChatbot from "@/frontend/components/ui/PortfolioChatbot";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Salah Eddine Berredjem",
  description: "Portfolio that showcasing my services and interactive experiences. Specializing in Developement & Machine learning/Deep learning.",
  keywords: "portfolio, Developement, ai, machine learning, deep learning, web development, frontend developer, ai engineer, ml engineer, dl engineer",
  authors: [{ name: "Salah Eddine Berredjem " }],
  openGraph: {
    title: "Salah Eddine Berredjem - Portfolio",
    description: "Modern portfolio showcasing my services and interactive experiences.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/me.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${arabicFont.variable} scroll-smooth custom-web-scrollbar`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Salah Eddine Berredjem",
              "jobTitle": "Web Frontend Developer & AI/ML Engineer",
              "description": "Portfolio showcasing my services and interactive experiences",
            })
          }}
        />
        <meta property="og:site_name" content="Salah Eddine Berredjem Portfolio" />
      </head>
      <body className="font-mono antialiased overflow-x-hidden" suppressHydrationWarning>
        {/* Background Stars Container */}
        <div className="fixed inset-0 -z-10 overflow-hidden grid content-center justify-items-center">
          <img src='/images/BWT.png' alt='Salah Eddine Berredjem' className="w-96 h-96 object-cover absolute z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.5] pointer-events-none select-none" />
          <StarsBackground />
        </div>

        <ImagePreloader />

        <ErrorBoundary componentName="Navigation" fallback={<HighPriorityFallback componentName="Navigation" />}>
          <Navbar />
        </ErrorBoundary>
        <main className="min-h-screen mx-0 sm:mx-6 md:mx-12 lg:mx-28 xl:mx-32 2xl:mx-44 overflow-x-clip relative z-30" id="main-content">
          {children}
          <LoadingOverlay />

        </main>
        <ErrorBoundary componentName="Footer" fallback={<HighPriorityFallback componentName="Footer" />}>
          <Footer />
        </ErrorBoundary>
        <PortfolioChatbot />
      </body>
    </html>
  );
}