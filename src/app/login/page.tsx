"use client";
import Link from "next/link";
import { GraduationCap, LockKeyhole, Mail } from "lucide-react";

export default function LoginPage() {
  return <main className="login-page"><section className="login-card">
    <div className="brand-mark">5T</div><p className="eyebrow">TRƯỜNG ĐẠI HỌC QUY NHƠN</p>
    <h1>Đăng nhập hệ thống</h1><p className="muted">QNU STUDENT 5 GOOD · Cổng quản lý danh hiệu</p>
    <form className="login-form" action="/">
      <label>Email hoặc mã sinh viên</label><div className="field"><Mail size={17}/><input type="text" placeholder="Nhập email hoặc mã sinh viên" required /></div>
      <label>Mật khẩu</label><div className="field"><LockKeyhole size={17}/><input type="password" placeholder="Nhập mật khẩu" required /></div>
      <button className="primary-btn" type="submit">Đăng nhập</button>
    </form>
    <p className="muted note">Đây là màn hình giao diện khởi tạo. Chức năng xác thực sẽ được kết nối ở giai đoạn backend.</p>
    <Link href="/" className="back-link"><GraduationCap size={16}/> Trở về trang tổng quan</Link>
  </section></main>;
}
