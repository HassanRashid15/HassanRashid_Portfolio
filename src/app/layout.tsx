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
        {/* Critical CSS only */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              body { font-family: system-ui, -apple-system, sans-serif; }
              .critical-fade-in { animation: fadeIn 0.6s ease-in; }
              @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
              .hero-gradient { min-height: 100vh; }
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
