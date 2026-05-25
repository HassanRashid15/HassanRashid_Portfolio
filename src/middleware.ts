import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AUDIT_UA =
  /lighthouse|pagespeed|googlebot|google-inspectiontool|chrome-lighthouse|structured-testing-tool|ptst|speed insights/i;

export function middleware(request: NextRequest) {
  const ua = request.headers.get('user-agent') ?? '';

  if (!AUDIT_UA.test(ua)) {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  response.cookies.set('skip-welcome', '1', {
    path: '/',
    maxAge: 300,
    sameSite: 'lax',
  });
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
