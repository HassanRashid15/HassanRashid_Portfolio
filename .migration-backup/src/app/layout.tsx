import "@/index.css";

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
        
        {/* PWA: tab / home-screen icons come from metadata.icons (NavLogo); manifest lists install sizes */}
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
                font-family: "Product Sans", Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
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
      <body className="font-sans antialiased bg-background text-foreground">
        <PWARegistration />
        <ThemeProvider>
          {/* Higher DENSITY_DISSIPATION = dye fades faster so it doesn't paint the whole screen */}
          <SplashCursorWrapper />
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

export const dynamic = 'auto';
export const revalidate = 0;

// eslint-disable-next-line react-refresh/only-export-components
export { metadata } from "./metadata";
