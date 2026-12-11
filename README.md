# QNU STUDENT 5 GOOD

Hệ thống quản lý phong trào và xét chọn danh hiệu Sinh viên 5 tốt – Trường Đại học Quy Nhơn.

## Công nghệ
- Next.js App Router, React, TypeScript
- Tailwind CSS 4
- Prisma ORM + PostgreSQL (schema khởi tạo)
- Zod, React Hook Form (dùng cho các biểu mẫu nghiệp vụ tiếp theo)

## Chạy local
Yêu cầu Node.js 20.9+.

```bash
npm install
cp .env.example .env
npm run dev
```

Mở http://localhost:3000.

## Phân hệ
- Cổng sinh viên: hồ sơ cá nhân, đăng ký đợt xét, kê khai 5 tiêu chí, minh chứng.
- Liên chi Hội cấp khoa: tiếp nhận, kiểm tra, yêu cầu bổ sung, đề xuất hồ sơ.
- Hội Sinh viên cấp trường: cấu hình năm học/đợt xét/tiêu chí, thẩm định, xét duyệt, công bố.
- Báo cáo: tổng hợp theo khoa, lớp, năm học và tiêu chí.

## Lưu ý quan trọng
Bản đầu tiên là nền móng giao diện và cấu trúc dự án. Dữ liệu hiển thị trên dashboard là dữ liệu minh họa, chưa phải số liệu chính thức. Chưa bật xác thực thật, upload minh chứng thật hoặc workflow ghi dữ liệu vào PostgreSQL. Không dùng bản demo để công bố kết quả xét chọn.
