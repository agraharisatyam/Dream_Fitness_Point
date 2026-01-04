import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Protect admin routes with additional security
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Option 1: Basic password protection (uncomment to enable)
    // const authHeader = request.headers.get('authorization')
    // const basicAuth = process.env.ADMIN_BASIC_AUTH || 'admin:password'
    // 
    // if (!authHeader || !authHeader.startsWith('Basic ')) {
    //   return new NextResponse('Authentication required', {
    //     status: 401,
    //     headers: {
    //       'WWW-Authenticate': 'Basic realm="Admin Area"',
    //     },
    //   })
    // }
    // 
    // const encoded = authHeader.split(' ')[1]
    // const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
    // 
    // if (decoded !== basicAuth) {
    //   return new NextResponse('Invalid credentials', { status: 401 })
    // }

    // Option 2: IP whitelist (uncomment to enable)
    // const allowedIPs = process.env.ADMIN_ALLOWED_IPS?.split(',') || []
    // const clientIP = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    // 
    // if (allowedIPs.length > 0 && !allowedIPs.includes(clientIP)) {
    //   return new NextResponse('Access denied', { status: 403 })
    // }

    // Option 3: Secret token in URL (uncomment to enable)
    // const secretToken = request.nextUrl.searchParams.get('token')
    // const validToken = process.env.ADMIN_SECRET_TOKEN
    // 
    // if (!secretToken || secretToken !== validToken) {
    //   return new NextResponse('Invalid access token', { status: 403 })
    // }
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*',
}

