// Chuyển khu vực theo địa chỉ sau dấu #.
const TRANG = {"":"trangChu", "hom-nay":"trangNgay", "trai-bai":"trangTrai", luot:"trangTrai",
  "thu-vien":"trangThuVien", la:"trangLa", hoc:"trangHoc", "lich-su":"trangLichSu", "nhat-ky":"trangNhatKy"};

const TIEU_DE = {trangNgay:"Lá hôm nay", trangTrai:"Trải bài", trangThuVien:"Thư viện 78 lá", trangLa:"Thư viện 78 lá",
  trangHoc:"Học Tarot", trangLichSu:"Lịch sử và yêu thích", trangNhatKy:"Nhật ký"};

function dieuHuong(){
  const [ten, id] = location.hash.slice(1).split("/");
  const trang = TRANG[ten] || "trangChu";
  for(const t of new Set(Object.values(TRANG))) $(t).hidden = t !== trang;
  document.querySelectorAll("nav a").forEach(a =>
    a.toggleAttribute("aria-current", a.dataset.trang.split(" ").includes(trang)));

  if(trang === "trangChu") hienTrangChu();
  if(trang === "trangTrai") hienTrai(ten === "luot" ? id : null);
  if(trang === "trangThuVien") locThuVien();
  if(trang === "trangLa") hienLa(id);
  if(trang === "trangLichSu") hienLichSu();
  if(trang === "trangNhatKy") hienNhatKy();
  document.body.dataset.trang = trang;
  document.title = TIEU_DE[trang] ? TIEU_DE[trang] + " · TAROTÉ" : "TAROTÉ – A little universe within you";
  window.scrollTo(0,0);
}

function moMenu(mo){
  document.querySelector(".dau-trang").classList.toggle("mo", mo);
  $("nutMenu").setAttribute("aria-expanded", mo);
  $("nutMenu").setAttribute("aria-label", mo ? "Đóng menu" : "Mở menu");
}

function khoiDong(){
  $("nutMenu").onclick = () => moMenu($("nutMenu").getAttribute("aria-expanded") !== "true");
  $("menu").addEventListener("click", e => { if(e.target.closest("a")) moMenu(false); });
  document.addEventListener("keydown", e => { if(e.key === "Escape") moMenu(false); });
  window.addEventListener("hashchange", () => moMenu(false));
  khoiDongTraiBai();
  khoiDongThuVien();
  khoiDongSoTay();
  khoiDongHoc();
  window.addEventListener("hashchange", dieuHuong);
  dieuHuong();
}
