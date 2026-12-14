# Automated test cases

These starter checks use Node.js's built-in test runner, so they do not need an additional test package. The command automatically starts and stops a temporary Next.js development server.

## Run them

From the project root, run `npm run test` (same suite as `npm run test:auto`). No separate `npm run dev` terminal is needed.

To run against another local/staging URL instead of starting a local server, run the suite directly with `TEST_BASE_URL` set, for example:

```powershell
$env:TEST_BASE_URL = 'https://your-staging-site.example'
node --test 'test cases/app-smoke.test.mjs'
```

The suite checks rendered page routes, a static asset, the resume response, API validation, same-origin rejection, chunked body limits, local rate limiting, and mocked Brevo failures. The email cases never contact the real provider or deliver email. Do not point staging abuse tests at production.

Production rate limiting now requires a working Upstash Redis configuration. If it is absent or unavailable, API requests fail closed with `503` instead of using per-instance memory limits. Vercel's `x-vercel-forwarded-for` is used on Vercel; on another host, set `TRUSTED_CLIENT_IP_HEADER` to a header your reverse proxy overwrites and strips from incoming client requests. Without a trusted IP header, local requests share the `unknown` bucket.

Production self-hosted deployments should also set `PUBLIC_SITE_URL` to the canonical HTTPS origin. Vercel deployments use the platform-provided `VERCEL_URL`. These trusted origins are used for server-side resume and preview asset URLs, rather than a caller-controlled Host header.

The standard `npm run test` command also runs the chatbot endpoint rate-limit check and a production-mode unit check proving that a Redis outage fails closed without using the weaker in-memory limiter. These run against the temporary local server or pure policy helper; they do not require a staging deployment, Redis changes, or real email delivery. No production Redis settings need to be changed for these checks.

These are HTTP smoke tests; they do not yet simulate clicks, keyboard input, or browser-only interactions. Add browser automation when a browser test runner is selected for the project.
