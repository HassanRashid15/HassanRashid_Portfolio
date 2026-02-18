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
                font-family: system-ui, -apple-system, sans-serif;
                line-height: 1.5;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              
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
              
              .hero-gradient {
                position: relative;
              }
              
              .hero-gradient::before {
                content: '';
                position: absolute;
                inset: 0;
                background: rgba(0, 0, 0, 0.1);
                z-index: 1;
              }
              
              .relative.z-10 {
                position: relative;
                z-index: 10;
              }
              
              .grid {
                display: grid;
              }
              
              @media (min-width: 1024px) {
                .lg\\:grid-cols-2 {
                  grid-template-columns: repeat(2, minmax(0, 1fr));
                }
              }
              
              .gap-12 {
                gap: 3rem;
              }
              
              @media (min-width: 1024px) {
                .lg\\:gap-16 {
                  gap: 4rem;
                }
              }
              
              .max-w-7xl {
                max-width: 80rem;
              }
              
              .mx-auto {
                margin-left: auto;
                margin-right: auto;
              }
              
              .animate-fade-in {
                animation: fadeIn 0.6s ease-in;
              }
              
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
              
              /* Prevent layout shift */
              .skeleton {
                background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                background-size: 200% 100%;
                animation: loading 1.5s infinite;
              }
              
              @keyframes loading {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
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
