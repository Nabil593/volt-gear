import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const sessionToken = request.cookies.get("better-auth.session_token")?.value;
  const devSessionToken = request.cookies.get("session_token")?.value;
  const hasSession = sessionToken || devSessionToken;

  const isProtectedPage =
    pathname.startsWith("/items/add") ||
    pathname.startsWith("/items/manage") ||
    pathname.startsWith("/items/edit");

  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/register");

  if (pathname === "/login" || pathname === "/register") {
    if (hasSession) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (isProtectedPage && !hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/items/add",
    "/items/manage",
    "/items/edit/:path*",
    "/login",
    "/register",
  ],
};