# QNU STUDENT 5 GOOD

Hệ thống quản lý phong trào và xét chọn danh hiệu Sinh viên 5 tốt – Trường Đại học Quy Nhơn.

## Công nghệ
- Next.js App Router, React, TypeScript
- Tailwind CSS 4
- Prisma ORM + PostgreSQL
- Zod, bcryptjs, jose

## Chạy local
Yêu cầu Node.js 20.9+.

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Mở http://localhost:3000.

## Khởi tạo cơ sở dữ liệu lần đầu
Sau khi điền `DATABASE_URL` trong `.env`, chạy `npm run db:push` để đồng bộ schema Prisma lên PostgreSQL. Sau đó khai báo `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_ADMIN_NAME` và chạy `npm run db:seed` để tạo tài khoản quản trị đầu tiên. Với môi trường đã quản lý migration, dùng `npm run db:migrate:deploy` khi đã có migration được tạo và kiểm tra trong repository.

## Cấu hình môi trường
- `DATABASE_URL`: chuỗi kết nối PostgreSQL.
- `NEXTAUTH_SECRET`: khóa ký phiên đăng nhập, cần là chuỗi ngẫu nhiên dài tối thiểu 32 ký tự. Không đưa khóa này lên GitHub.
- `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_ADMIN_NAME`: chỉ dùng để tạo tài khoản quản trị đầu tiên bằng lệnh `npm run db:seed`; mật khẩu cần tối thiểu 12 ký tự và không commit các giá trị thật.
- Khi cập nhật biến môi trường trên Vercel, cần triển khai lại ứng dụng.

## Phân hệ dự kiến
- Cổng sinh viên: hồ sơ cá nhân, đăng ký đợt xét, kê khai 5 tiêu chí, tải minh chứng.
- Liên chi Hội cấp khoa: tiếp nhận, kiểm tra, yêu cầu bổ sung, đề xuất hồ sơ.
- Hội Sinh viên cấp trường: cấu hình năm học/đợt xét/tiêu chí, thẩm định, xét duyệt, công bố.
- Báo cáo: tổng hợp theo khoa, lớp, năm học và tiêu chí.

## Tình trạng triển khai
- Đã kết nối biểu mẫu đăng nhập với API xác thực tài khoản trong PostgreSQL.
- Mật khẩu được kiểm tra bằng bcrypt; phiên đăng nhập dùng JWT ký HS256 và cookie HttpOnly.
- Các trang ứng dụng được middleware bảo vệ; có API đăng xuất.
- Vai trò tài khoản được đưa vào phiên đăng nhập. Phân quyền chi tiết theo từng màn hình/API sẽ triển khai ở bước RBAC tiếp theo.
- Cần cấu hình PostgreSQL và `NEXTAUTH_SECRET` trước khi đăng nhập thực tế. Dùng các biến `SEED_ADMIN_*` trong môi trường local để tạo tài khoản quản trị ban đầu bằng `npm run db:seed`; script lưu mật khẩu dưới dạng bcrypt hash, không lưu mật khẩu dạng văn bản.
- Dashboard hiện vẫn có dữ liệu minh họa. Chưa bật upload minh chứng thật, đồng bộ dữ liệu sinh viên hoặc quy trình ghi nhận hồ sơ thực tế.
- Không dùng số liệu minh họa để công bố kết quả xét chọn.

## Lộ trình tiếp theo
1. Hoàn tất kết nối PostgreSQL, migration và tài khoản quản trị ban đầu.
2. Phân quyền RBAC cho sinh viên, cán bộ cấp khoa, cán bộ cấp trường và quản trị hệ thống.
3. Xây dựng cổng sinh viên và quy trình đăng ký hồ sơ/đính kèm minh chứng.
4. Xây dựng màn hình thẩm định, yêu cầu bổ sung, phê duyệt và công bố kết quả.
5. Báo cáo, xuất Excel/PDF và nhật ký kiểm toán.
