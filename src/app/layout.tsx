import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { ThemeProvider } from "@/components/ThemeProvider";
import SplashCursorWrapper from "@/components/SplashCursorWrapper";
import { BackToTop } from "@/components/BackToTop";
import { CacheClearButton } from "@/components/CacheClearButton";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: {
    default: "Hassan Rashid — AI-Powered Frontend Engineer & SaaS Builder",
    template: "%s | Hassan Rashid — AI-Powered Frontend Engineer"
  },
  description: "Specializing in AI-powered frontend development, SaaS architecture, and intelligent automation. Building scalable, high-performance web applications with an AI-first approach.",
  keywords: ["AI-Driven Frontend", "SaaS Developer", "Automation Specialist", "AI Automation", "Hire Hassan Rashid", "Next.js AI", "React SaaS", "Workflow Automation", "Web Development"],
  authors: [{ name: "Hassan Rashid" }],
  creator: "Hassan Rashid",
  metadataBase: new URL("https://hassan-rashid-portfolio.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hassan Rashid — AI-Powered Frontend Engineer & SaaS Builder",
    description: "Building the future of web apps with AI-driven development, SaaS solutions, and intelligent automation.",
    url: "https://hassan-rashid-portfolio.vercel.app",
    siteName: "Hassan Rashid Portfolio",
    images: [
      {
        url: "/opengraph.jpg",
        width: 1200,
        height: 630,
        alt: "Hassan Rashid - AI-Powered Frontend & Automation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Rashid — AI-Powered Frontend Engineer & SaaS Builder",
    description: "Building modern, AI-first SaaS experiences with React and Next.js.",
    creator: "@hassan_rashid",
    images: ["/opengraph.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/NavLogo.ico", sizes: "32x32" },
      { url: "/favicon.ico" }
    ],
    shortcut: "/NavLogo.ico",
    apple: "/NavLogo.ico",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased body-custom">
        <Providers includeThemeProvider={true}>
          <SmoothScrollProvider>
            <SplashCursorWrapper />
            <div className="relative z-10">
              {children}
              <BackToTop />
              <CacheClearButton />
            </div>
          </SmoothScrollProvider>
        </Providers>
      </body>
    </html>
  );
}
