import { z } from "zod";

export const loginSchema = z.object({
  identity: z.string().trim().min(1, "Vui lòng nhập email hoặc mã sinh viên."),
  password: z.string().min(8, "Mật khẩu phải có ít nhất 8 ký tự.")
});

export const academicYearSchema = z.object({
  name: z.string().trim().min(4).max(20),
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().optional()
});

export const criterionSchema = z.object({
  code: z.string().trim().min(1).max(20),
  name: z.string().trim().min(3).max(150),
  description: z.string().max(2000).optional(),
  sortOrder: z.number().int().min(0).default(0)
});

export const applicationSubmitSchema = z.object({
  applicationId: z.string().min(1),
  confirmAccuracy: z.literal(true, { errorMap: () => ({ message: "Bạn cần xác nhận tính chính xác của hồ sơ." }) })
});
