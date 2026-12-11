export const CORE_CRITERIA = [
  { code: "MORAL", name: "Đạo đức tốt", order: 1 },
  { code: "STUDY", name: "Học tập tốt", order: 2 },
  { code: "FITNESS", name: "Thể lực tốt", order: 3 },
  { code: "VOLUNTEER", name: "Tình nguyện tốt", order: 4 },
  { code: "INTEGRATION", name: "Hội nhập tốt", order: 5 }
] as const;

export const USER_ROLE_LABELS = {
  STUDENT: "Sinh viên",
  FACULTY_REVIEWER: "Cán bộ thẩm định cấp khoa",
  UNIVERSITY_REVIEWER: "Cán bộ thẩm định cấp trường",
  SYSTEM_ADMIN: "Quản trị hệ thống"
} as const;

export const APPLICATION_STATUS_LABELS = {
  DRAFT: "Bản nháp",
  SUBMITTED: "Đã nộp",
  FACULTY_REVIEW: "Khoa đang thẩm định",
  NEEDS_REVISION: "Yêu cầu bổ sung",
  UNIVERSITY_REVIEW: "Trường đang thẩm định",
  APPROVED: "Đã được phê duyệt",
  REJECTED: "Không được phê duyệt",
  WITHDRAWN: "Đã rút hồ sơ"
} as const;
