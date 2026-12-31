import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  console.log(`Middleware: Processing path ${path}`)

  // Define public paths that don't require authentication
  const isPublicPath =
    path === "/login" ||
    path === "/register" ||
    path === "/" ||
    path.startsWith("/api/auth") ||
    path.startsWith("/api/debug") || // Allow debug endpoint
    path.startsWith("/_next")

  // Get the session cookie
  const sessionCookie = request.cookies.get("session_id")?.value
  console.log(`Middleware: Session cookie ${sessionCookie ? "exists" : "missing"}`)

  // If the path requires authentication and there's no session, redirect to login
  if (!isPublicPath && !sessionCookie) {
    console.log(`Middleware: Redirecting to login from ${path}`)
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // If the user is logged in and trying to access login/register, redirect to dashboard
  if (sessionCookie && (path === "/login" || path === "/register")) {
    console.log(`Middleware: Redirecting to dashboard from ${path}`)
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  console.log(`Middleware: Allowing access to ${path}`)
  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
}
