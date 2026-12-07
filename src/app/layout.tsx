import type { Metadata } from 'next'
import { headers } from 'next/headers'
import './globals.css'
import { AppShell } from '@/components/AppShell'

export const metadata: Metadata = {
  title: 'Hassan Rashid - AI-Driven Frontend Developer & SaaS Automation Expert',
  description: 'Full Stack Developer specializing in AI-powered SaaS platforms and intelligent workflow automation. Building high-scale, autonomous digital products with modern frontend architecture.',
  openGraph: {
    title: 'Hassan Rashid | AI Frontend Developer & Automation Expert',
    description: 'Specializing in AI-powered SaaS platforms and intelligent workflow automation.',
    type: 'website',
    url: 'https://hassan-rashid-portfolio.vercel.app/',
    images: [
      {
        url: 'https://hassan-rashid-portfolio.vercel.app/Assets/Images/portfolioimg.svg',
        width: 1200,
        height: 630,
        alt: 'Hassan Rashid | AI Frontend Developer & Automation Expert',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hassan Rashid | AI Frontend Developer & Automation Expert',
    description: 'Specializing in AI-powered SaaS platforms and intelligent workflow automation.',
    images: ['https://hassan-rashid-portfolio.vercel.app/Assets/Images/portfolioimg.svg'],
  },
}

/** Runs before paint to prevent theme / welcome flash. Nonced via CSP. */
const antiFlashScript = `
(function () {
  try {
    var theme = localStorage.getItem('theme');
    document.documentElement.classList.add(theme === 'light' ? 'light' : 'dark');
    var path = location.pathname || '/';
    var isHome = path === '/' || path === '';
    var skip =
      document.cookie.indexOf('skip-welcome=') !== -1 ||
      localStorage.getItem('welcomeScreenShown') === 'true';
    // Welcome overlay only exists on home — never blank other routes
    if (isHome && !skip) document.documentElement.classList.add('welcome-loading');
    else document.documentElement.classList.remove('welcome-loading');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: antiFlashScript }}
        />
      </head>
      <body className="bg-black text-foreground antialiased" suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
