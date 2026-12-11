"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, CheckCircle2, Eye, EyeOff, GraduationCap, LockKeyhole, ShieldCheck, Sparkles, UserRound } from "lucide-react";

export default function StudentLoginPage() {
  const [studentCode, setStudentCode] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/student-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identity: studentCode.trim(), password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Không thể đăng nhập. Vui lòng thử lại.");
        return;
      }
      window.location.assign("/sinh-vien");
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng kiểm tra kết nối internet.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="student-auth">
      <section className="student-auth-visual">
        <div className="student-auth-top">
          <div className="student-brand-symbol">5<span>T</span></div>
          <div><strong>QNU STUDENT 5 GOOD</strong><small>TRƯỜNG ĐẠI HỌC QUY NHƠN</small></div>
        </div>
        <div className="student-visual-copy">
          <span className="student-kicker"><Sparkles size={14}/> HÀNH TRÌNH SINH VIÊN 5 TỐT</span>
          <h1>Ghi dấu hành trình.<br/><em>Khẳng định bản thân.</em></h1>
          <p>Mỗi trải nghiệm là một dấu ấn. Cùng nhìn lại, hoàn thiện và lan tỏa hành trình rèn luyện Sinh viên 5 tốt của bạn.</p>
          <div className="student-five">
            <div><b>01</b><span>Đạo đức tốt</span></div>
            <div><b>02</b><span>Học tập tốt</span></div>
            <div><b>03</b><span>Thể lực tốt</span></div>
            <div><b>04</b><span>Tình nguyện tốt</span></div>
            <div><b>05</b><span>Hội nhập tốt</span></div>
          </div>
        </div>
        <div className="student-visual-foot"><ShieldCheck size={15}/> Cổng thông tin dành cho sinh viên Trường Đại học Quy Nhơn</div>
        <div className="student-orb student-orb-one"/><div className="student-orb student-orb-two"/>
      </section>

      <section className="student-auth-panel">
        <div className="student-auth-mobile-brand"><div className="student-brand-symbol">5<span>T</span></div><strong>QNU STUDENT 5 GOOD</strong></div>
        <div className="student-login-box">
          <div className="student-login-icon"><GraduationCap size={25}/></div>
          <span className="student-login-eyebrow">CỔNG SINH VIÊN</span>
          <h2>Chào mừng bạn!</h2>
          <p className="student-login-desc">Đăng nhập để quản lý hồ sơ và hành trình Sinh viên 5 tốt.</p>

          <form onSubmit={handleSubmit} className="student-login-form">
            <label htmlFor="student-code">Mã số sinh viên</label>
            <div className="student-input-wrap"><UserRound size={18}/><input id="student-code" value={studentCode} onChange={e=>setStudentCode(e.target.value)} placeholder="Nhập mã số sinh viên" autoComplete="username" required/></div>
            <label htmlFor="student-password">Mật khẩu</label>
            <div className="student-input-wrap"><LockKeyhole size={18}/><input id="student-password" type={showPassword?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Nhập mật khẩu" autoComplete="current-password" minLength={8} required/><button type="button" className="student-eye" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Ẩn mật khẩu":"Hiện mật khẩu"}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>
            {error ? <div className="student-login-error" role="alert">{error}</div> : null}
            <button className="student-submit" type="submit" disabled={loading}>{loading?"Đang xác thực...":"Đăng nhập cổng sinh viên"} <ArrowRight size={17}/></button>
          </form>

          <div className="student-login-security"><ShieldCheck size={16}/><span>Thông tin đăng nhập được bảo vệ an toàn.</span></div>
          <div className="student-login-help"><span>Bạn chưa có tài khoản hoặc không đăng nhập được?</span><p>Liên hệ Hội Sinh viên hoặc bộ phận quản trị hệ thống để được hỗ trợ.</p></div>
          <Link href="/login" className="student-staff-link"><BookOpenCheck size={15}/> Đăng nhập dành cho cán bộ, quản trị viên</Link>
        </div>
        <footer className="student-auth-footer">© {new Date().getFullYear()} Trường Đại học Quy Nhơn · QNU STUDENT 5 GOOD</footer>
      </section>
    </main>
  );
}
