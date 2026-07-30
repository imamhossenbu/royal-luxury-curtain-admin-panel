import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const publicRoutes = ["/login", "/forgot-password", "/reset-password"];

// Next.js 16 renamed the `middleware.ts` file convention to `proxy.ts` and
// the exported function from `middleware` to `proxy`. Behavior is identical
// — only the names changed. See: https://nextjs.org/docs/messages/middleware-to-proxy
export function proxy(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  const path = request.nextUrl.pathname;

  if (!token && !publicRoutes.includes(path)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Logged in but sitting on a public/auth page OR the bare root path —
  // send them straight to the dashboard instead of showing those pages.
  if (token && (publicRoutes.includes(path) || path === "/")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
