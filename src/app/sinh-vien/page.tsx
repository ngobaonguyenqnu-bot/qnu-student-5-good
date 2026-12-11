"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Award, BookOpen, ClipboardList, LogOut, ShieldCheck, UserRound } from "lucide-react";

type Account = { fullName: string; role: string; id: string; email: string; facultyId: string | null };

export default function StudentHomePage() {
  const router = useRouter();
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/session").then(async response => {
      if (!response.ok) { router.replace("/sinh-vien/dang-nhap"); return null; }
      return response.json();
    }).then(data => { if (data?.user) setAccount(data.user); }).finally(() => setLoading(false));
  }, [router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/sinh-vien/dang-nhap");
  }

  return <main className="student-home">
    <header className="student-home-header">
      <div className="student-home-brand"><div className="student-brand-symbol">5<span>T</span></div><div><b>QNU STUDENT 5 GOOD</b><small>CỔNG SINH VIÊN</small></div></div>
      <button onClick={logout} className="student-home-logout"><LogOut size={16}/> Đăng xuất</button>
    </header>
    <section className="student-home-content">
      <span className="student-login-eyebrow">KHÔNG GIAN SINH VIÊN</span>
      <h1>{loading ? "Đang tải thông tin..." : `Xin chào, ${account?.fullName ?? "bạn"}!`}</h1>
      <p>Chào mừng bạn đến với hành trình rèn luyện và xét chọn danh hiệu Sinh viên 5 tốt.</p>
      <div className="student-home-profile"><div className="student-home-avatar"><UserRound size={25}/></div><div><b>{account?.fullName ?? "Tài khoản sinh viên"}</b><small>{account?.email ?? "Đang tải thông tin tài khoản"}</small></div><ShieldCheck size={19}/></div>
      <div className="student-home-cards">
        <article><div><ClipboardList size={21}/></div><h3>Hồ sơ của tôi</h3><p>Quản lý thông tin và theo dõi tình trạng hồ sơ đăng ký danh hiệu.</p><span>Đang hoàn thiện</span></article>
        <article><div><Award size={21}/></div><h3>Tiêu chí Sinh viên 5 tốt</h3><p>Xem các tiêu chí, yêu cầu và minh chứng cần chuẩn bị.</p><span>Đang hoàn thiện</span></article>
        <article><div><BookOpen size={21}/></div><h3>Hướng dẫn tham gia</h3><p>Tìm hiểu quy trình đăng ký, nộp minh chứng và xét duyệt.</p><span>Đang hoàn thiện</span></article>
      </div>
      <div className="student-home-note">Cổng sinh viên đã có khung đăng nhập. Các chức năng kê khai hồ sơ, tải minh chứng và theo dõi xét duyệt sẽ được triển khai ở các bước tiếp theo.</div>
    </section>
    <footer className="student-home-footer">© {new Date().getFullYear()} Trường Đại học Quy Nhơn</footer>
  </main>;
}
