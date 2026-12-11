// Chuyển khu vực theo địa chỉ sau dấu #.
const TRANG = {"":"trangChu", "hom-nay":"trangNgay", "trai-bai":"trangTrai", luot:"trangTrai",
  "thu-vien":"trangThuVien", la:"trangLa", hoc:"trangHoc", "lich-su":"trangLichSu", "nhat-ky":"trangNhatKy"};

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
  window.scrollTo(0,0);
}

function khoiDong(){
  khoiDongTraiBai();
  khoiDongThuVien();
  khoiDongSoTay();
  khoiDongHoc();
  window.addEventListener("hashchange", dieuHuong);
  dieuHuong();
}
