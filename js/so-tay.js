// Lịch sử rút bài, yêu thích, nhật ký và sao lưu.
let chiYeuThich = false;

const gioGhi = d => d.toLocaleString("vi-VN", {dateStyle:"short", timeStyle:"short"});

function tenLuot(l){
  const ngay = l.luc ? gioGhi(thoiDiem(l)) : thoiDiem(l).toLocaleDateString("vi-VN");
  const ten = l.kieu === "ngay" ? "Lá hôm nay" : KIEU[l.kieu].ten + " · " + CHU_DE[l.chuDe];
  return ngay + " · " + ten + (l.cauHoi ? " · " + l.cauHoi : "");
}
const laTrongLuot = l => l.la.map(d => BAI.find(b => b.id === d.id).ten + (d.nguoc ? " ngược" : "")).join(", ");
const luotDocDuoc = () => docKho().luot.filter(l => (l.kieu === "ngay" || KIEU[l.kieu]) && l.la.every(d => BAI.some(b => b.id === d.id)));

function nutXoa(chu, hoiLai, lam){
  const b = the("button", "nut-phu", chu);
  b.type = "button";
  b.onclick = () => { if(confirm(hoiLai)) lam(); };
  return b;
}

function hienLichSu(){
  const yt = dsYeuThich("luot");
  const ds = luotDocDuoc().filter(l => !chiYeuThich || yt.includes(l.id)).reverse();
  $("locTatCa").setAttribute("aria-pressed", !chiYeuThich);
  $("locYeuThich").setAttribute("aria-pressed", chiYeuThich);

  $("dsLichSu").replaceChildren(...ds.map(l => {
    const li = the("li", "muc");
    const hang = the("div", "hang");
    hang.append(nutYeuThich("luot", l.id), nutXoa("Xóa", "Xóa lượt này? Không lấy lại được.", () => { xoaLuot(l.id); hienLichSu(); }));
    li.append(lienKet("#luot/" + l.id, tenLuot(l)), the("p", "phu", laTrongLuot(l)), hang);
    return li;
  }));
  if(!ds.length) $("dsLichSu").append(the("li", "phu", chiYeuThich ? "Chưa có lượt nào được yêu thích." : "Chưa có lượt rút nào."));

  const la = dsYeuThich("la").map(id => BAI.find(b => b.id === id)).filter(Boolean);
  $("laYeuThich").replaceChildren(...la.map(oThuVien));
  if(!la.length) $("laYeuThich").append(the("p", "phu", "Chưa có lá yêu thích. Bạn đánh dấu trong thư viện."));
}

// Một ghi chép kèm nút sửa và xóa.
function mucNhatKy(g, veLai){
  const li = the("li", "muc");
  const l = g.luotId && luotDocDuoc().find(x => x.id === g.luotId);
  li.append(the("small", "phu", "Ghi lúc " + gioGhi(new Date(g.luc))));
  if(l) li.append(the("br"), lienKet("#luot/" + l.id, tenLuot(l)));
  const chu = the("p", "ghi-chep", g.noiDung);
  const hang = the("div", "hang");
  const sua = the("button", "nut-phu", "Sửa");
  sua.type = "button";
  sua.onclick = () => {
    const o = the("textarea"); o.value = g.noiDung; o.rows = 4; o.maxLength = 4000;
    o.setAttribute("aria-label", "Sửa ghi chép");
    const luu = the("button", "nut-phu", "Lưu");
    luu.type = "button";
    luu.onclick = () => {
      if(!o.value.trim()) return;
      if(luuNhatKy(o.value.trim(), null, g.id)) veLai(); else alert("Trình duyệt không cho lưu.");
    };
    chu.replaceWith(o);
    hang.replaceChildren(luu);
    o.focus();
  };
  hang.append(sua, nutXoa("Xóa", "Xóa ghi chép này? Không lấy lại được.", () => { xoaNhatKy(g.id); veLai(); }));
  li.append(chu, hang);
  return li;
}

// Ô viết nhật ký, dùng ở trang Nhật ký và dưới mỗi kết quả trải bài.
function oViet(luotId, veLai){
  const form = the("form", "o-viet");
  const o = the("textarea"); o.rows = 4; o.maxLength = 4000; o.required = true;
  o.setAttribute("aria-label", "Ghi chép mới");
  o.placeholder = "Lá bài gợi cho bạn điều gì?";
  const bao = the("p", "phu");
  bao.setAttribute("role", "status");
  const nut = the("button", "nut", "Lưu ghi chép");
  form.append(o, nut, bao);
  form.onsubmit = e => {
    e.preventDefault();
    if(!o.value.trim()) return;
    if(luuNhatKy(o.value.trim(), luotId)){
      o.value = ""; veLai();
      // Trang Nhật ký vẽ lại cả ô viết, trang kết quả thì giữ ô cũ.
      const noi = form.isConnected ? bao : document.querySelector("#vietMoi [role=status]");
      if(noi) noi.textContent = "Đã lưu ghi chép.";
    }
    else bao.textContent = "Trình duyệt không cho lưu.";
  };
  return form;
}

function hienNhatKy(){
  const ds = dsNhatKy().slice().reverse();
  $("vietMoi").replaceChildren(oViet(null, hienNhatKy));
  $("dsNhatKy").replaceChildren(...ds.map(g => mucNhatKy(g, hienNhatKy)));
  if(!ds.length) $("dsNhatKy").append(the("li", "phu", "Chưa có ghi chép nào."));
}

// Phần thêm dưới một kết quả đã lưu: đánh dấu yêu thích và ghi nhật ký.
function ghiKemLuot(luotId){
  const hop = the("div", "ghi-kem");
  const ds = the("ul", "ds-muc");
  const ve = () => ds.replaceChildren(...dsNhatKy().filter(g => g.luotId === luotId).map(g => mucNhatKy(g, ve)));
  hop.append(nutYeuThich("luot", luotId), the("h3", "", "Nhật ký cho lượt này"), oViet(luotId, ve), ds);
  ve();
  return hop;
}

function khoiDongSoTay(){
  $("locTatCa").onclick = () => { chiYeuThich = false; hienLichSu(); };
  $("locYeuThich").onclick = () => { chiYeuThich = true; hienLichSu(); };
  $("xuat").onclick = () => {
    const a = the("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(docKho(), null, 1)], {type:"application/json"}));
    a.download = "tarote-sao-luu-" + maNgay(new Date()) + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("nhap").onchange = async e => {
    const tep = e.target.files[0];
    if(!tep) return;
    try{
      const kq = nhapKho(await tep.text());
      $("baoNhap").textContent = `Đã thêm ${kq.luot} lượt rút và ${kq.nhatKy} ghi chép.`;
      hienLichSu();
    }catch{ $("baoNhap").textContent = "Không đọc được tệp này. Hãy chọn tệp sao lưu của trang."; }
    e.target.value = "";
  };
}
