import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const token = (await cookies()).get("qnu_5good_session")?.value;
  const secret = process.env.NEXTAUTH_SECRET;
  if (!token || !secret || secret.length < 32) {
    return NextResponse.json({ message: "Chưa đăng nhập." }, { status: 401 });
  }

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), {
      algorithms: ["HS256"],
    });
    if (!payload.sub) {
      return NextResponse.json({ message: "Phiên đăng nhập không hợp lệ." }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, fullName: true, email: true, role: true, facultyId: true, isActive: true },
    });
    if (!user || !user.isActive) {
      const response = NextResponse.json({ message: "Tài khoản không còn hoạt động." }, { status: 401 });
      response.cookies.set("qnu_5good_session", "", { path: "/", maxAge: 0 });
      return response;
    }

    return NextResponse.json({ user }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    const response = NextResponse.json({ message: "Phiên đăng nhập đã hết hạn." }, { status: 401 });
    response.cookies.set("qnu_5good_session", "", { path: "/", maxAge: 0 });
    return response;
  }
}
