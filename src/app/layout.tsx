import type { Metadata } from 'next'
import '../index.css'
import { AppShell } from '@/components/AppShell'

export const metadata: Metadata = {
  title: 'Hassan Rashid - Portfolio',
  description: 'Full Stack Developer Portfolio',
}

/** Runs before paint to prevent theme / welcome flash. */
const antiFlashScript = `
(function () {
  try {
    var theme = localStorage.getItem('theme');
    document.documentElement.classList.add(theme === 'light' ? 'light' : 'dark');
    var skip =
      document.cookie.indexOf('skip-welcome=') !== -1 ||
      localStorage.getItem('welcomeScreenShown') === 'true';
    if (!skip) document.documentElement.classList.add('welcome-loading');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: antiFlashScript }} />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
