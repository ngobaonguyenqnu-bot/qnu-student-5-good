import { NextRequest, NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { SignJWT } from "jose";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Thông tin đăng nhập không hợp lệ." }, { status: 400 });
  }

  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret || secret.length < 32) {
    return NextResponse.json({ message: "Hệ thống chưa được cấu hình khóa bảo mật đăng nhập." }, { status: 503 });
  }

  try {
    const studentCode = parsed.data.identity.trim();
    const student = await prisma.student.findUnique({
      where: { studentCode },
      include: { user: true },
    });

    if (!student?.user || !student.user.isActive || student.user.role !== "STUDENT") {
      return NextResponse.json({ message: "Mã sinh viên hoặc mật khẩu không chính xác." }, { status: 401 });
    }

    const valid = await compare(parsed.data.password, student.user.passwordHash);
    if (!valid) {
      return NextResponse.json({ message: "Mã sinh viên hoặc mật khẩu không chính xác." }, { status: 401 });
    }

    const token = await new SignJWT({
      role: student.user.role,
      fullName: student.fullName,
      studentCode: student.studentCode,
      facultyId: student.facultyId,
      studentId: student.id,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(student.user.id)
      .setIssuedAt()
      .setExpirationTime("8h")
      .sign(new TextEncoder().encode(secret));

    const response = NextResponse.json({
      user: {
        fullName: student.fullName,
        studentCode: student.studentCode,
        className: student.className,
        facultyId: student.facultyId,
      },
    });
    response.cookies.set("qnu_5good_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 8 * 60 * 60,
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Student login error:", error);
    return NextResponse.json({ message: "Máy chủ chưa thể xử lý đăng nhập." }, { status: 500 });
  }
}
