import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "admin_session";

function sessionToken() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  return Buffer.from(`admin:${password}`).toString("base64");
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Lasam libera pagina de login si API-ul de login, ca sa nu blocam accesul la ele
  if (pathname === "/admin/login" || pathname === "/api/admin/login") {
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const cookie = req.cookies.get(COOKIE_NAME);
    if (cookie?.value !== sessionToken()) {
      if (pathname.startsWith("/api/admin")) {
        return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
      }
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
