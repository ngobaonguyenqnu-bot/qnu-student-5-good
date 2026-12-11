import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  const fullName = process.env.SEED_ADMIN_NAME?.trim();

  if (!email || !password || !fullName) {
    throw new Error("Cần khai báo SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD và SEED_ADMIN_NAME.");
  }
  if (password.length < 12) {
    throw new Error("SEED_ADMIN_PASSWORD phải có ít nhất 12 ký tự.");
  }

  const passwordHash = await hash(password, 12);
  const admin = await prisma.user.upsert({
    where: { email },
    update: { fullName, passwordHash, role: "SYSTEM_ADMIN", isActive: true },
    create: { email, fullName, passwordHash, role: "SYSTEM_ADMIN", isActive: true },
    select: { id: true, email: true, fullName: true, role: true },
  });

  console.log("Đã khởi tạo tài khoản quản trị:", admin.email);
}

main()
  .catch((error) => {
    console.error("Không thể khởi tạo tài khoản quản trị:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
