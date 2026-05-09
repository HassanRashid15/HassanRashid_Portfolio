import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { ThemeProvider } from "@/components/ThemeProvider";
import SplashCursorWrapper from "@/components/SplashCursorWrapper";
import { BackToTop } from "@/components/BackToTop";
import { CacheClearButton } from "@/components/CacheClearButton";

export const metadata: Metadata = {
  title: {
    default: "Hassan Rashid | Senior Frontend Developer & UI Specialist",
    template: "%s | Hassan Rashid"
  },
  description: "Senior Frontend Developer specializing in React, Next.js, and AI-driven UI/UX. Building high-performance, accessible, and stunning digital experiences.",
  keywords: ["Frontend Developer", "React Developer", "Next.js", "UI/UX Designer", "Hassan Rashid", "Web Development", "JavaScript", "TypeScript", "Tailwind CSS"],
  authors: [{ name: "Hassan Rashid" }],
  creator: "Hassan Rashid",
  metadataBase: new URL("https://hassan-rashid-portfolio.vercel.app"), // Placeholder, adjust if different
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hassan Rashid | Senior Frontend Developer & UI Specialist",
    description: "Building modern, user-centric web experiences with React and Next.js.",
    url: "https://hassan-rashid-portfolio.vercel.app",
    siteName: "Hassan Rashid Portfolio",
    images: [
      {
        url: "/opengraph.jpg",
        width: 1200,
        height: 630,
        alt: "Hassan Rashid Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Rashid | Senior Frontend Developer",
    description: "Building modern, user-centric web experiences with React and Next.js.",
    creator: "@hassan_rashid", // Adjust if different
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
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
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
      <body className="antialiased overflow-x-hidden">
        <Providers includeThemeProvider={true}>
          <SplashCursorWrapper />
          <div className="relative z-10">
            {children}
            <BackToTop />
            <CacheClearButton />
          </div>
        </Providers>
      </body>
    </html>
  );
}
