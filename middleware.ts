import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE = "qnu_5good_session";
const PUBLIC_PATHS = ["/login", "/sinh-vien/dang-nhap"];

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (PUBLIC_PATHS.includes(pathname) || pathname.startsWith("/api/auth/")) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const secret = process.env.NEXTAUTH_SECRET;

  if (!token || !secret || secret.length < 32) {
    const loginUrl = new URL("/sinh-vien/dang-nhap", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"] });
    if (pathname.startsWith("/sinh-vien") && payload.role !== "STUDENT") {
      return NextResponse.redirect(new URL("/", request.url));
    }
    if (pathname === "/" && payload.role === "STUDENT") {
      return NextResponse.redirect(new URL("/sinh-vien", request.url));
    }
    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/sinh-vien/dang-nhap", request.url));
    response.cookies.set(SESSION_COOKIE, "", {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "lax", path: "/", maxAge: 0,
    });
    return response;
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
