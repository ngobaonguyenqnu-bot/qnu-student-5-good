"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, LockKeyhole, Mail, LoaderCircle } from "lucide-react";

export default function LoginPage() {
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identity, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Không thể đăng nhập. Vui lòng thử lại.");
        return;
      }
      window.location.assign("/");
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand-mark">5T</div>
        <p className="eyebrow">TRƯỜNG ĐẠI HỌC QUY NHƠN</p>
        <h1>Đăng nhập hệ thống</h1>
        <p className="muted">QNU STUDENT 5 GOOD · Cổng quản lý danh hiệu</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="identity">Email hoặc mã sinh viên</label>
          <div className="field">
            <Mail size={17} />
            <input id="identity" name="identity" type="text" autoComplete="username"
              placeholder="Nhập email hoặc mã sinh viên" value={identity}
              onChange={(event) => setIdentity(event.target.value)} required />
          </div>
          <label htmlFor="password">Mật khẩu</label>
          <div className="field">
            <LockKeyhole size={17} />
            <input id="password" name="password" type="password" autoComplete="current-password"
              placeholder="Nhập mật khẩu" value={password}
              onChange={(event) => setPassword(event.target.value)} required minLength={8} />
          </div>
          {error ? <p role="alert" style={{ color: "#c43d4b", fontSize: 11, lineHeight: 1.6 }}>{error}</p> : null}
          <button className="primary-btn" type="submit" disabled={loading}
            style={{ opacity: loading ? 0.7 : 1, justifyContent: "center" }}>
            {loading ? <><LoaderCircle size={15} className="animate-spin" /> Đang xác thực...</> : "Đăng nhập"}
          </button>
        </form>
        <p className="muted note">Sử dụng tài khoản do đơn vị quản trị hệ thống cấp. Phiên đăng nhập được bảo vệ bằng cookie bảo mật.</p>
        <Link href="/" className="back-link"><GraduationCap size={16} /> Trở về trang tổng quan</Link>
      </section>
    </main>
  );
}
