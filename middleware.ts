import { NextResponse, type NextRequest } from 'next/server'

// Convert ArrayBuffer to hex string
function toHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function middleware(request: NextRequest) {
  const sitePassword = process.env.SITE_PASSWORD
  // If no password is set, do nothing
  if (!sitePassword) return NextResponse.next()

  const { pathname, search } = request.nextUrl

  // Allowlist public paths
  const isAllowlisted =
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/studio') ||
    pathname.startsWith('/password') ||
    pathname === '/favicon.ico' ||
    /\.(?:png|jpg|jpeg|gif|svg|webp|ico|txt|xml)$/.test(pathname)

  if (isAllowlisted) return NextResponse.next()

  // Validate cookie
  const authCookie = request.cookies.get('site_auth')?.value
  if (authCookie) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sitePassword))
    const expected = toHex(digest)
    if (authCookie === expected) {
      return NextResponse.next()
    }
  }

  // Not authorized -> redirect to password page, preserve target
  const url = request.nextUrl.clone()
  url.pathname = '/password'
  url.search = search ? `${search}&from=${encodeURIComponent(pathname)}` : `?from=${encodeURIComponent(pathname)}`
  return NextResponse.redirect(url)
}

// Match all paths except static assets, studio, and the password page
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|password|studio|.*\.(?:png|jpg|jpeg|gif|svg|webp|ico|txt|xml)).*)'],
}

