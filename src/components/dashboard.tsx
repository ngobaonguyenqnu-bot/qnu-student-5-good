"use client";
import { useEffect, useMemo, useState } from "react";
import { LayoutDashboard, Users, ClipboardList, BadgeCheck, FileCheck2, Settings, ChartNoAxesCombined, Bell, Menu, Search, Download, Plus, ChevronRight, CalendarDays, ShieldCheck, BookOpen, X, LogOut } from "lucide-react";

const navGroups = [
 {label:"TỔNG QUAN",items:[["Tổng quan",LayoutDashboard],["Quản lý sinh viên",Users],["Hồ sơ đăng ký",ClipboardList]]},
 {label:"THẨM ĐỊNH & XÉT DUYỆT",items:[["Tiêu chí & minh chứng",BookOpen],["Thẩm định hồ sơ",FileCheck2],["Kết quả xét chọn",BadgeCheck]]},
 {label:"QUẢN TRỊ HỆ THỐNG",items:[["Thống kê báo cáo",ChartNoAxesCombined],["Quản lý tài khoản",ShieldCheck],["Cấu hình hệ thống",Settings]]}
] as const;
const students = [
 {initials:"NA",name:"Nguyễn Anh",className:"CNTT K48A",faculty:"Công nghệ thông tin",status:"Đã hoàn tất",tone:"green"},
 {initials:"TH",name:"Trần Hoàng",className:"QTKD K49A",faculty:"Kinh tế & Kế toán",status:"Chờ thẩm định",tone:"yellow"},
 {initials:"PL",name:"Phạm Linh",className:"SP Toán K48",faculty:"Sư phạm",status:"Đang bổ sung",tone:"blue"},
 {initials:"VT",name:"Võ Thành",className:"Luật K49A",faculty:"Luật & QLNN",status:"Đã hoàn tất",tone:"green"},
 {initials:"LM",name:"Lê Minh",className:"CNTT K49B",faculty:"Công nghệ thông tin",status:"Chờ thẩm định",tone:"yellow"}
];
const criteria = [
 {icon:"♧",name:"Đạo đức tốt",description:"Rèn luyện, ý thức công dân",value:82},
 {icon:"▤",name:"Học tập tốt",description:"Kết quả học tập và nghiên cứu khoa học",value:76},
 {icon:"⚑",name:"Thể lực tốt",description:"Thể dục thể thao và sức khỏe",value:68},
 {icon:"♡",name:"Tình nguyện tốt",description:"Hoạt động tình nguyện và cộng đồng",value:91},
 {icon:"◎",name:"Hội nhập tốt",description:"Ngoại ngữ, kỹ năng và hội nhập",value:59}
];
const roleLabels:Record<string,string>={STUDENT:"Sinh viên",FACULTY_REVIEWER:"Cán bộ thẩm định cấp khoa",UNIVERSITY_REVIEWER:"Cán bộ thẩm định cấp trường",SYSTEM_ADMIN:"Quản trị hệ thống"};\nconst titles:Record<string,string>={"Tổng quan":"Tổng quan hệ thống","Quản lý sinh viên":"Quản lý sinh viên","Hồ sơ đăng ký":"Hồ sơ đăng ký xét danh hiệu","Tiêu chí & minh chứng":"Tiêu chí & minh chứng","Thẩm định hồ sơ":"Thẩm định hồ sơ","Kết quả xét chọn":"Kết quả xét chọn","Thống kê báo cáo":"Thống kê & báo cáo","Quản lý tài khoản":"Quản lý tài khoản","Cấu hình hệ thống":"Cấu hình hệ thống"};

export default function Dashboard(){
 const [active,setActive]=useState("Tổng quan"); const [mobile,setMobile]=useState(false); const [search,setSearch]=useState(""); const [year,setYear]=useState("2026 – 2027"); const [account,setAccount]=useState<{fullName:string;role:string}|null>(null);\n useEffect(()=>{fetch("/api/auth/session").then(r=>r.ok?r.json():null).then(data=>{if(data?.user)setAccount(data.user)}).catch(()=>{});},[]);
 const filtered=useMemo(()=>students.filter(s=>[s.name,s.className,s.faculty,s.status].join(" ").toLowerCase().includes(search.toLowerCase())),[search]);
 async function handleLogout(){ await fetch("/api/auth/logout",{method:"POST"}); window.location.assign("/login"); }
 return <div className="app-shell">
  <aside className={`sidebar ${mobile?"open":""}`}>
   <div className="brand"><div className="brand-mark">5T</div><div><strong>QNU STUDENT 5 GOOD</strong><small>HỆ THỐNG QUẢN LÝ DANH HIỆU</small></div></div>
   {navGroups.map(group=><div key={group.label}><div className="nav-label">{group.label}</div><nav className="nav">{group.items.map(([label,Icon])=><a href="#" key={label} className={active===label?"active":""} onClick={e=>{e.preventDefault();setActive(label);setMobile(false)}}><Icon size={15}/>{label}</a>)}</nav></div>)}
   <div className="sidebar-bottom"><div className="user-mini"><div className="avatar">HSV</div><div><b>{account?.fullName ?? "Đang tải tài khoản"}</b><small>{account ? (roleLabels[account.role] ?? account.role) : "QNU STUDENT 5 GOOD"}</small></div></div></div>
  </aside>
  <main className="main">
   <header className="topbar"><div style={{display:"flex",alignItems:"center",gap:12}}><button className="icon-btn mobile-menu" onClick={()=>setMobile(!mobile)} aria-label="Mở menu">{mobile?<X size={15}/>:<Menu size={15}/>}</button><div className="crumb">Hệ thống / <b>{active}</b></div></div><div className="top-actions"><button className="icon-btn" aria-label="Tìm kiếm"><Search size={14}/></button><button className="icon-btn" aria-label="Thông báo"><Bell size={14}/><i className="dot"/></button><div className="top-user"><div className="avatar">HSV</div><span>{account?.fullName ?? "Tài khoản"}</span></div><button className="icon-btn" onClick={handleLogout} aria-label="Đăng xuất" title="Đăng xuất"><LogOut size={14}/></button></div></header>
   <div className="content">
    <div className="page-head"><div><div className="eyebrow">HỘI SINH VIÊN VIỆT NAM · TRƯỜNG ĐẠI HỌC QUY NHƠN</div><h1>{titles[active]}</h1><p>Quản lý và theo dõi công tác xét chọn danh hiệu Sinh viên 5 tốt toàn trường.</p></div><div className="actions" style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}><select value={year} onChange={e=>setYear(e.target.value)} style={{border:"1px solid #e2eaf1",borderRadius:9,padding:"9px 11px",fontSize:10,color:"#45617b",background:"white"}}><option>2026 – 2027</option><option>2025 – 2026</option><option>2024 – 2025</option></select><button className="btn btn-primary"><Plus size={13}/> Tạo đợt xét</button></div></div>
    {active==="Tổng quan"?<>
     <div className="stats">
      <div className="stat"><div className="stat-top">Tổng sinh viên đăng ký <span className="stat-icon"><Users size={15}/></span></div><strong>1.248 <small className="positive">↑ 12,8%</small></strong><small>So với năm học trước</small></div>
      <div className="stat"><div className="stat-top">Hồ sơ đã hoàn tất <span className="stat-icon"><FileCheck2 size={15}/></span></div><strong>856 <small>68,6%</small></strong><small>Đã nộp đủ thông tin và minh chứng</small></div>
      <div className="stat"><div className="stat-top">Đang thẩm định <span className="stat-icon"><ClipboardList size={15}/></span></div><strong>273</strong><small>Hồ sơ đang được các cấp xử lý</small></div>
      <div className="stat"><div className="stat-top">Đề xuất đạt danh hiệu <span className="stat-icon"><BadgeCheck size={15}/></span></div><strong>119</strong><small>Chờ kết quả xét duyệt cuối cùng</small></div>
     </div>
     <div className="grid-main"><div>
      <section className="panel"><div className="panel-head"><div><h3>Tình hình hồ sơ theo tháng</h3><p>Số lượng hồ sơ đăng ký trong năm học {year}</p></div><button className="btn btn-light"><CalendarDays size={12}/> Năm học</button></div><div className="chart-area">{[38,55,46,72,61,87,69,95,78,60,82,100].map((v,i)=><div className="bar-col" key={i}><div className="bar" style={{height:`${v}%`}}/><span>T{i+1}</span></div>)}</div><div className="legend"><span><i/> Hồ sơ đăng ký mới</span><span>Biểu đồ minh họa – chưa phải dữ liệu thực</span></div></section>
      <section className="panel"><div className="panel-head"><div><h3>Hồ sơ mới cập nhật</h3><p>Theo dõi các hồ sơ gần đây trên toàn trường</p></div><button className="link" onClick={()=>setActive("Hồ sơ đăng ký")}>Xem tất cả <ChevronRight size={11} style={{display:"inline"}}/></button></div><div className="table-wrap"><table><thead><tr><th>SINH VIÊN</th><th>LỚP</th><th>ĐƠN VỊ</th><th>TRẠNG THÁI</th><th/></tr></thead><tbody>{students.slice(0,4).map(s=><tr key={s.initials}><td><div className="student-cell"><div className="avatar">{s.initials}</div><b>{s.name}</b></div></td><td>{s.className}</td><td>{s.faculty}</td><td><span className={`status status-${s.tone}`}>{s.status}</span></td><td><ChevronRight size={13}/></td></tr>)}</tbody></table></div></section>
     </div><div>
      <section className="panel"><div className="panel-head"><div><h3>Tiến độ theo 5 tiêu chí</h3><p>Tỷ lệ hồ sơ đáp ứng từng tiêu chí</p></div><button className="link" onClick={()=>setActive("Tiêu chí & minh chứng")}>Chi tiết</button></div><div className="criteria-list">{criteria.map(c=><div className="criterion" key={c.name}><div className="criterion-icon">{c.icon}</div><div className="criterion-name"><b>{c.name}</b><small>{c.description}</small><div className="progress"><span style={{width:`${c.value}%`}}/></div></div><em>{c.value}%</em></div>)}</div></section>
      <section className="panel"><div className="panel-head"><div><h3>Hoạt động gần đây</h3><p>Cập nhật từ hệ thống</p></div></div><div className="activity"><div className="activity-item"><i className="activity-bullet"/><div><b>Đợt xét năm học 2026–2027 đã được khởi tạo</b><small>Dữ liệu minh họa · 20 phút trước</small></div></div><div className="activity-item"><i className="activity-bullet"/><div><b>12 hồ sơ được Liên chi Hội khoa CNTT tiếp nhận</b><small>Dữ liệu minh họa · 1 giờ trước</small></div></div><div className="activity-item"><i className="activity-bullet"/><div><b>08 hồ sơ được yêu cầu bổ sung minh chứng</b><small>Dữ liệu minh họa · 3 giờ trước</small></div></div></div></section>
     </div></div>
    </>:<section className="panel"><div className="panel-head"><div><h3>{titles[active]}</h3><p>Danh sách minh họa trong bản giao diện khởi tạo; dữ liệu thật sẽ được kết nối với PostgreSQL.</p></div><button className="btn btn-primary"><Plus size={13}/> Thêm mới</button></div><div style={{display:"flex",gap:9,marginBottom:14,flexWrap:"wrap"}}><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm theo họ tên, lớp, khoa..." style={{border:"1px solid #e2eaf1",borderRadius:8,padding:"9px 11px",fontSize:10,minWidth:220,flex:1}}/><button className="btn btn-light"><Download size={12}/> Xuất dữ liệu</button></div><div className="table-wrap"><table><thead><tr><th>SINH VIÊN</th><th>LỚP</th><th>ĐƠN VỊ</th><th>TRẠNG THÁI HỒ SƠ</th><th>THAO TÁC</th></tr></thead><tbody>{filtered.map(s=><tr key={s.initials}><td><div className="student-cell"><div className="avatar">{s.initials}</div><b>{s.name}</b></div></td><td>{s.className}</td><td>{s.faculty}</td><td><span className={`status status-${s.tone}`}>{s.status}</span></td><td><button className="btn btn-light">Chi tiết</button></td></tr>)}</tbody></table></div></section>}
    <div className="footer">© 2026 HỘI SINH VIÊN VIỆT NAM – TRƯỜNG ĐẠI HỌC QUY NHƠN · QNU STUDENT 5 GOOD</div>
   </div>
  </main>
 </div>;
}
