# Quy trình nghiệp vụ dự kiến

## Vai trò
- STUDENT: tạo và quản lý hồ sơ của chính mình.
- FACULTY_REVIEWER: tiếp nhận hồ sơ thuộc khoa được phân công; yêu cầu bổ sung hoặc đề xuất lên cấp trường.
- UNIVERSITY_REVIEWER: thẩm định hồ sơ toàn trường theo phân công.
- SYSTEM_ADMIN: cấu hình hệ thống, năm học, đợt xét, tiêu chí và tài khoản.

## Luồng hồ sơ
DRAFT → SUBMITTED → FACULTY_REVIEW → UNIVERSITY_REVIEW → APPROVED / REJECTED

FACULTY_REVIEW hoặc UNIVERSITY_REVIEW có thể chuyển NEEDS_REVISION; sinh viên cập nhật và nộp lại để tiếp tục luồng xét.

## Nguyên tắc
1. Không tự động kết luận đạt danh hiệu chỉ từ dữ liệu demo.
2. Mỗi thay đổi trạng thái cần lưu người thực hiện, thời điểm và ghi chú.
3. Phân quyền theo vai trò và phạm vi khoa.
4. Tiêu chí, điều kiện, minh chứng và thời hạn phải cấu hình theo từng đợt xét.
5. Kết quả chỉ công bố sau khi cấp có thẩm quyền phê duyệt.
