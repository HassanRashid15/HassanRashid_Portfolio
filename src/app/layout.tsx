import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Bai_Jamjuree } from "next/font/google";
import "@/index.css";
import { Providers } from "@/components/Providers";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
  preload: true
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space-grotesk",
  display: 'swap',
  preload: true
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: 'swap',
  preload: false // Load on demand
});

const baiJamjuree = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-bai-jamjuree",
  display: 'swap',
  preload: true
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

import { AnimatedBackground } from "@/components/AnimatedBackground";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Critical CSS for above-the-fold content */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              body { font-family: var(--font-space-grotesk), sans-serif; }
              .critical-fade-in { animation: fadeIn 0.6s ease-in; }
              @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            `,
          }}
        />
        
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/Assets/Images/portfolioimg.webp" as="image" type="image/webp" />
                
        {/* Resource hints for better performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                const wasShown = localStorage.getItem('welcomeScreenShown') === 'true';
                if (!wasShown && window.location.pathname === '/') {
                  document.documentElement.classList.add('welcome-loading');
                  const theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  document.addEventListener('DOMContentLoaded', function() {
                    const staticScreen = document.getElementById('welcome-screen-static');
                    if (staticScreen && theme === 'dark') {
                      staticScreen.classList.add('dark');
                    }
                  });
                }
              })();
            `,
          }}
        />
        <style
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              html.welcome-loading .main-content-wrapper,
              html.welcome-loading .global-bg-container {
                display: none !important;
              }
              #welcome-screen-static {
                position: fixed;
                inset: 0;
                z-index: 99;
                background: white;
                display: none;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                font-family: sans-serif;
              }
              #welcome-screen-static.dark {
                background: #0a0a0a;
              }
              #welcome-screen-static.dark .static-hello {
                color: white;
              }
              html.welcome-loading #welcome-screen-static {
                display: flex;
              }
              .static-hello {
                font-size: 5rem;
                font-weight: 600;
                color: black;
                letter-spacing: -0.02em;
                font-family: 'Bai Jamjuree', sans-serif;
              }
              #welcome-screen-static.dark .static-hello {
                color: white;
              }
            `,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${baiJamjuree.variable} font-sans antialiased bg-background text-foreground`}>
        <Providers>
          <div className="global-bg-container">
            <AnimatedBackground />
          </div>
          <div id="root" className="relative z-10">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
