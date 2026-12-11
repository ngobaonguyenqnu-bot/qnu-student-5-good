import { NextRequest, NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { SignJWT } from "jose";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations";

const SESSION_COOKIE = "qnu_5good_session";
const SESSION_SECONDS = 8 * 60 * 60;

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "Thông tin đăng nhập không hợp lệ." },
      { status: 400 },
    );
  }

  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret || secret.length < 32) {
    return NextResponse.json(
      { message: "Hệ thống chưa được cấu hình khóa bảo mật đăng nhập." },
      { status: 503 },
    );
  }

  try {
    const identity = parsed.data.identity;
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: identity },
          { student: { is: { studentCode: identity } } },
        ],
      },
      include: { student: true },
    });

    if (!user || !user.isActive) {
      return NextResponse.json({ message: "Tài khoản hoặc mật khẩu không chính xác." }, { status: 401 });
    }

    const passwordIsValid = await compare(parsed.data.password, user.passwordHash);
    if (!passwordIsValid) {
      return NextResponse.json({ message: "Tài khoản hoặc mật khẩu không chính xác." }, { status: 401 });
    }

    const token = await new SignJWT({
      role: user.role,
      fullName: user.fullName,
      facultyId: user.facultyId,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(user.id)
      .setIssuedAt()
      .setExpirationTime("8h")
      .sign(new TextEncoder().encode(secret));

    const response = NextResponse.json({
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        studentCode: user.student?.studentCode ?? null,
      },
    });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_SECONDS,
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Authentication error:", error);
    return NextResponse.json({ message: "Máy chủ chưa thể xử lý đăng nhập." }, { status: 500 });
  }
}
