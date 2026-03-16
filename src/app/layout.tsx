import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Bai_Jamjuree } from "next/font/google";
import "@/index.css";

// Optimize font loading to reduce render-blocking
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
  preload: false // Load on demand to reduce blocking
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space-grotesk",
  display: 'swap',
  preload: false, // Change to false to reduce blocking
  weight: ['400', '600'], // Reduce weights for faster loading
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: 'swap',
  preload: false // Load on demand
});

const baiJamjuree = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["400", "500", "600"], // Reduced weights for smaller payload
  variable: "--font-bai-jamjuree",
  display: 'swap',
  preload: false // Load on demand
});

export const metadata: Metadata = {
  title: "Hire Hassan - Frontend Developer and Designer Consultant | Portfolio",
  description: "Personal portfolio showcasing projects, skills, and professional work by Hassan Rashid",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com'),
  authors: [{ name: "Hassan Rashid" }],
  openGraph: {
    title: "Aura Portfolio - Hassan Rashid",
    description: "Personal portfolio showcasing projects, skills, and professional work by Hassan Rashid",
    type: "website",
    images: "/Assets/Images/portfolioimg.webp",
  },
  twitter: {
    card: "summary_large_image",
    site: "@HassanRashid15",
    images: "/Assets/Images/portfolioimg.webp",
  },
};

import FloatingLines from "@/components/FloatingLines";
import { BackToTop } from "@/components/BackToTop";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CacheClearButton } from "@/components/CacheClearButton";
import SplashCursorWrapper from "@/components/SplashCursorWrapper";
import PWARegistration from "./pwa-registration";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* PWA Meta Tags */}
        <meta name="application-name" content="Aura Portfolio" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Aura" />
        <meta name="description" content="A modern portfolio website showcasing creative work and skills" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/icons/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#000000" />
        
        {/* PWA Icons */}
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#000000" />
        
        {/* Critical CSS inlined to prevent render blocking */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Critical above-the-fold styles */
              * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
              }
              
              body {
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                line-height: 1.5;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              
              /* Prevent layout shift */
              .min-h-screen {
                min-height: 100vh;
              }
              
              .flex {
                display: flex;
              }
              
              .items-center {
                align-items: center;
              }
              
              .justify-center {
                justify-content: center;
              }
              
              .relative {
                position: relative;
              }
              
              .overflow-hidden {
                overflow: hidden;
              }
              
              .container {
                width: 100%;
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 1rem;
              }
              
              @media (min-width: 640px) {
                .container {
                  padding: 0 1.5rem;
                }
              }
              
              .text-center {
                text-align: center;
              }
              
              @media (min-width: 1024px) {
                .text-center {
                  text-align: left;
                }
              }
              
              /* Hide scrollbar utility */
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
              
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
            `,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${baiJamjuree.variable} font-sans antialiased bg-background text-foreground`}>
        <PWARegistration />
        <ThemeProvider>
          {/* Higher DENSITY_DISSIPATION = dye fades faster so it doesn't paint the whole screen */}
          <SplashCursorWrapper />
          <div className="global-bg-container">
            <FloatingLines 
              linesGradient={['#1a237e', '#283593', '#1a237e']}
              enabledWaves={['top', 'middle', 'bottom']}
              lineCount={[8, 6, 4]}
              lineDistance={[8, 6, 4]}
              animationSpeed={0.5}
              interactive={true}
              parallax={true}
              parallaxStrength={0.15}
              mixBlendMode="normal"
            />
          </div>
          <div id="root" className="relative z-10">
            {children}
            <BackToTop />
            <CacheClearButton />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
