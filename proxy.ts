import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// public pages
const publicRoutes = ['/login', '/register', '/welcome']

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  )

  const token = request.cookies.get('access_token')?.value
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

  let isAuthenticated = false

  if (token) {
    try {
      const res = await fetch(`${baseUrl}/auth/me`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Cookie: `access_token=${token}`,
        },
        cache: 'no-store',
      })

      if (res.ok) {
        isAuthenticated = true
      }
    } catch {
      isAuthenticated = false
    }
  }

  // user is authenticated and he want to go to public pages
  // send him to the /
  if (isAuthenticated && isPublicRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // User is not authenticated and want to go to ther protected pages
  // send him to the Login page
  if (!isAuthenticated && !isPublicRoute) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    if (token) {
      response.cookies.delete('access_token')
    }
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}