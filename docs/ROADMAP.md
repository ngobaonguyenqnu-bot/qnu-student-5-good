# Lộ trình phát triển

## Giai đoạn 1 – Nền móng (đã khởi tạo)
- Next.js App Router, TypeScript, Tailwind CSS.
- Dashboard quản trị bản đầu và màn hình đăng nhập giao diện.
- Prisma schema cho người dùng, sinh viên, khoa, năm học, đợt xét, tiêu chí, hồ sơ, thành tích, minh chứng và lịch sử.
- CI cơ bản: kiểm tra Prisma, TypeScript và build.

## Giai đoạn 2 – Backend và bảo mật
- Chọn nhà cung cấp PostgreSQL và cấu hình DATABASE_URL.
- Hoàn thiện đăng nhập, hash mật khẩu, session an toàn, reset mật khẩu.
- Middleware và server-side authorization theo vai trò/phạm vi khoa.
- Audit log không thể sửa bởi người dùng thông thường.

## Giai đoạn 3 – Nghiệp vụ sinh viên
- Hồ sơ cá nhân và đối soát mã sinh viên/lớp/khoa.
- Chọn đợt xét đang mở, lưu bản nháp.
- Kê khai thành tích theo tiêu chí/điều kiện được cấu hình.
- Upload minh chứng có giới hạn định dạng, dung lượng, kiểm tra quyền truy cập.
- Nộp hồ sơ và theo dõi lịch sử.

## Giai đoạn 4 – Nghiệp vụ thẩm định
- Hàng đợi hồ sơ theo khoa và cấp trường.
- Chấp nhận/từ chối minh chứng, ghi lý do.
- Yêu cầu bổ sung, nộp lại, chuyển cấp.
- Chốt kết quả theo quy chế được phê duyệt.

## Giai đoạn 5 – Báo cáo và vận hành
- Thống kê theo năm học, đợt xét, khoa, lớp, tiêu chí.
- Xuất Excel/PDF.
- Công bố danh sách sau phê duyệt.
- Sao lưu, giám sát, kiểm thử bảo mật và nghiệm thu.

## Điều kiện dữ liệu
Các con số trên dashboard hiện là dữ liệu minh họa. Không được dùng làm báo cáo hoặc kết quả chính thức. Điều kiện đạt từng tiêu chí cần nhập từ văn bản/quy chế chính thức do nhà trường/Hội Sinh viên cung cấp.
