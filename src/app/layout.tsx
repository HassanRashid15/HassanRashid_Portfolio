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
  preload: true, // Critical font, preload it
  weight: ['300', '400', '500', '600', '700'], // Specify weights to reduce payload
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
              body { font-family: system-ui, -apple-system, sans-serif; } /* Fallback font */
              .critical-fade-in { animation: fadeIn 0.6s ease-in; }
              @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
              /* Prevent layout shift */
              .hero-gradient { min-height: 100vh; }
              .loading-skeleton { background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%); background-size: 200% 100%; animation: loading 1.5s infinite; }
              @keyframes loading { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
            `,
          }}
        />
        
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/Assets/Images/portfolioimg.webp" as="image" type="image/webp" />
        
        {/* Preload critical CSS */}
        <link rel="preload" href="/_next/static/css/app/layout.css" as="style" />
        
        {/* Preload critical fonts */}
        <link rel="preload" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" as="style" />
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" 
        />
                
        {/* Resource hints for better performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        
        {/* Optimized service worker management */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Optimized service worker cleanup
              if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
                navigator.serviceWorker.getRegistrations().then(function(registrations) {
                  for(let registration of registrations) {
                    registration.unregister();
                  }
                });
              }
              
              // Preload critical resources for LCP
              if ('requestIdleCallback' in window) {
                requestIdleCallback(() => {
                  // Preload non-critical resources during idle time
                  const preloadLink = document.createElement('link');
                  preloadLink.rel = 'preload';
                  preloadLink.href = '/Assets/Images/portfolioimg.webp';
                  preloadLink.as = 'image';
                  document.head.appendChild(preloadLink);
                });
              }
            `,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${baiJamjuree.variable} font-sans antialiased bg-background text-foreground`}>
        <div className="global-bg-container">
          <AnimatedBackground />
        </div>
        <div id="root" className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
