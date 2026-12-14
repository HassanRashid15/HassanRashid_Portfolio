/**
 * Build a per-request Content-Security-Policy.
 * Scripts use a nonce + strict-dynamic (no script-src 'unsafe-inline').
 * Styles keep 'unsafe-inline' for Tailwind / Framer Motion inline styles.
 */
export function buildCspHeader(nonce: string): string {
  const isDev = process.env.NODE_ENV === "development";

  const directives = [
    "default-src 'self'",
    [
      "script-src 'self'",
      `'nonce-${nonce}'`,
      "'strict-dynamic'",
      isDev ? "'unsafe-eval'" : null,
      "'wasm-unsafe-eval'", // tesseract.js
    ]
      .filter(Boolean)
      .join(" "),
    "style-src 'self' 'unsafe-inline'",
    [
      "img-src 'self' data: blob:",
      "https://cdn.jsdelivr.net",
      "https://static.cdnlogo.com",
      "https://cursor.sh",
      "https://ui.shadcn.com",
      "https://ui-avatars.com",
      "https://picsum.photos",
    ].join(" "),
    "font-src 'self' data:",
    "connect-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com blob:",
    "worker-src 'self' blob: https://cdnjs.cloudflare.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ];

  return directives.join("; ").replace(/\s{2,}/g, " ").trim();
}
