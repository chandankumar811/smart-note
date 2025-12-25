import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get("refreshToken");
  const { pathname } = request.nextUrl;

  const protectedRoutes = ["/dashboard", "/notes", "/tasks", "/search"];
  const authRoutes = ["/login", "/signup", "/verify-email", "verify-email/:path*"];

  // 🔴 Rule 1: Not logged in → block protected routes
  if (
    !refreshToken &&
    protectedRoutes.some((route) => pathname.startsWith(route))
  ) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 🔵 Rule 2: Logged in → block auth routes
  if (
    refreshToken &&
    authRoutes.some((route) => pathname.startsWith(route))
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/notes/:path*",
    "/tasks/:path*",
    "/search/:path*",
    "/login",
    "/signup",
    "/verify-email", "/verify-email/:path*", "/tasks", "/tasks:path*", "/add-task"
  ],
};
