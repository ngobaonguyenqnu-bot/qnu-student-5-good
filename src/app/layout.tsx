import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QNU STUDENT 5 GOOD",
  description: "Hệ thống quản lý và xét chọn danh hiệu Sinh viên 5 tốt – Trường Đại học Quy Nhơn.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
