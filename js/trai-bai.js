// Trang trải bài: xáo, rút, lưu và hiện lại kết quả.
const CHU_DE = {tongQuan:"Tổng quan", tinhYeu:"Tình yêu", congViec:"Công việc", taiChinh:"Tài chính", sucKhoe:"Sức khỏe", banThan:"Phát triển bản thân"};
const LUU_Y = {sucKhoe:"Lá bài không chẩn đoán bệnh. Thấy bất thường thì đi khám.",
  taiChinh:"Đừng quyết khoản lớn hay việc pháp lý chỉ dựa vào lá bài. Hãy hỏi người có chuyên môn."};

const yCuaLa = (l, chuDe) => chuDe === "tongQuan" ? l.tongQuan : l.linhVuc[chuDe];

// Số ngẫu nhiên từ 0 đến n-1, chia đều.
function ngauNhien(n){
  const gioiHan = Math.floor(4294967296 / n) * n, o = new Uint32Array(1);
  do crypto.getRandomValues(o); while(o[0] >= gioiHan);
  return o[0] % n;
}
// Xáo cả bộ rồi lấy từ trên xuống nên không trùng lá.
function xaoBai(){
  const bo = BAI.map(l => l.id);
  for(let i = bo.length - 1; i > 0; i--){ const j = ngauNhien(i+1); [bo[i], bo[j]] = [bo[j], bo[i]]; }
  return bo;
}
function traiBai(kieu, chuDe, cauHoi, la){
  const luc = new Date();
  const luot = {id:luc.getTime().toString(36) + "-" + ngauNhien(1e6).toString(36), ngay:maNgay(luc), luc:luc.toISOString(),
    kieu, chuDe, cauHoi, la};
  const gan = docKho().luot.slice(-4).map(l => l.tongHop?.dung).filter(Boolean);   // để Easy tránh lặp cách kể vừa dùng
  luot.tongHop = tongHop(kieu, la, chuDe, cauHoi, gan);   // lưu kèm để kết quả cũ không đổi khi quy tắc đổi
  return luot;
}

// Bày cả bộ úp cho người xem tự chọn. Thứ tự và chiều xuôi ngược đã định ngay lúc xáo.
let dangChon = null;
function moChonLa(yeuCau){
  const bo = xaoBai().map(id => ({id, nguoc:ngauNhien(2) === 1}));
  dangChon = {...yeuCau, bo, chon:[]};
  const nutBai = bo.map((d,i) => {
    const b = the("button", "la-up");
    b.type = "button";
    b.onclick = () => {
      const {chon} = dangChon, vt = chon.indexOf(i);
      if(vt >= 0) chon.splice(vt, 1);
      else if(chon.length < KIEU[dangChon.kieu].viTri.length) chon.push(i);
      veDaChon();
    };
    b.style.setProperty("--t", (i % 26) / 12.5 - 1);   // vị trí trên cung: -1 trái, 1 phải
    return b;
  });
  $("boUp").replaceChildren(...[0,26,52].map(dau => {
    const hang = the("div", "cung");
    hang.append(...nutBai.slice(dau, dau + 26));
    return hang;
  }));
  $("formTrai").hidden = true;
  $("ganDay").hidden = true;
  $("chonLa").hidden = false;
  veDaChon();
  $("chonTieuDe").focus({preventScroll:true});
  $("chonLa").scrollIntoView({block:"start"});
  $("boUp").scrollLeft = ($("boUp").scrollWidth - $("boUp").clientWidth) / 2;   // màn hẹp: mở ở giữa cung
}
function veDaChon(){
  const {kieu, chon} = dangChon, viTri = KIEU[kieu].viTri, du = chon.length === viTri.length;
  $("boUp").querySelectorAll(".la-up").forEach((b,i) => {
    const thu = chon.indexOf(i) + 1;
    b.textContent = thu || "";
    b.setAttribute("aria-pressed", thu > 0);
    b.setAttribute("aria-label", "Lá úp số " + (i+1) + (thu ? ", đã chọn làm lá thứ " + thu : ""));
  });
  $("chonTieuDe").textContent = "Chọn " + viTri.length + " lá của bạn";
  $("chonNhac").textContent = du ? "Đã đủ " + viTri.length + " lá. Bấm Lật bài để xem."
    : "Đã chọn " + chon.length + "/" + viTri.length + ". Lá tiếp theo: " + viTri[chon.length].ten + ".";
  $("latBai").disabled = !du;
}
function dongChonLa(){
  dangChon = null;
  $("chonLa").hidden = true;
}

function the(ten, lop, chu){
  const e = document.createElement(ten);
  if(lop) e.className = lop;
  if(chu) e.textContent = chu;
  return e;
}
function anhLa(l, nguoc){
  const khung = the("span", "anh-la" + (nguoc ? " nguoc" : ""));
  khung.append(the("b", "", l.ten));
  const img = the("img");
  img.src = "https://commons.wikimedia.org/wiki/Special:FilePath/" + l.anh + "?width=330";
  img.alt = "Lá " + l.ten + (nguoc ? " ngược" : " xuôi");
  img.onerror = () => img.remove();
  khung.append(img);
  return khung;
}

function hienKetQua(luot, daLuu){
  const kieu = KIEU[luot.kieu], hop = $("ketQua"), t = luot.tongHop;
  const dau = the("div", "dau");
  dau.append(the("h2", "", kieu.ten + " · " + CHU_DE[luot.chuDe]),
    the("p", "phu", new Date(luot.luc).toLocaleString("vi-VN", {dateStyle:"long", timeStyle:"short"})));
  if(luot.cauHoi) dau.append(the("p", "cau-hoi", luot.cauHoi));
  if(LUU_Y[luot.chuDe]) dau.append(the("p", "luu-y", LUU_Y[luot.chuDe]));
  if(!daLuu) dau.append(the("p", "luu-y", "Trình duyệt không cho lưu. Tải lại trang là mất kết quả này."));

  const ban = the("div", "ban-trai");
  ban.style.setProperty("--cot", kieu.cot);
  const doc = the("ol", "vi-tri");
  luot.la.forEach((d,i) => {
    const l = BAI.find(b => b.id === d.id), v = kieu.viTri[i], chieu = d.nguoc ? "nguoc" : "xuoi";
    const o = the("button", "o-la");
    o.style.gridColumn = v.o[0]; o.style.gridRow = v.o[1];
    if(typeof v.o[0] === "string") o.classList.add("giua");   // lá đứng giữa hai cột
    o.style.setProperty("--i", i);
    o.append(anhLa(l, d.nguoc), the("small", "", (i+1) + ". " + v.ten));
    const muc = the("li", "hop");
    muc.tabIndex = -1;
    muc.append(the("strong", "", (i+1) + ". " + v.ten + ": " + v.hoi), the("p", "phu", v.y),
      the("h3", "", l.ten + (d.nguoc ? " · ngược" : " · xuôi")),
      the("p", "phu tu-khoa", l.tuKhoa[chieu]), the("p", "y-cu", yCuaLa(l, (t.phienBan >= 3 && t.chuDe) || luot.chuDe)[chieu]));
    o.onclick = () => { muc.scrollIntoView({block:"center"}); muc.focus({preventScroll:true}); };
    if(t.phienBan >= 2) themHaiCheDo(muc, d, i, luot.kieu, t.chuDe || luot.chuDe, t);
    ban.append(o); doc.append(muc);
  });

  const chung = the("div", "tong-hop");
  chung.append(the("h2", "", ["D1.2","D1.3","D2"].includes(t.ban) ? "Thông điệp xuyên suốt" : luot.la.length > 1 || t.phienBan >= 2 ? "Thông điệp chung" : "Gợi ý"));
  if(t.phienBan >= 2) veThongDiep(chung, t);
  else for(const [ten, cau] of [["Toàn cảnh", t.chung], ["Điểm liên kết", t.lienKet], ["Điểm kéo ngược nhau", t.mauThuan], ["Bạn có thể làm", t.goiY]]){
    if(!cau.length) continue;
    chung.append(the("h3", "", ten));
    const ul = the("ul");
    ul.append(...cau.map(c => the("li", "", c)));
    chung.append(ul);
  }
  if(!t.phienBan && luot.la.length > 1 && !t.mauThuan.length) chung.append(the("p", "phu", "Lượt này không có cặp lá nào kéo ngược nhau rõ rệt."));
  chung.append(the("p", "phu", "Đây là gợi ý để suy ngẫm. Quyết định vẫn là của bạn."));

  chung.tabIndex = -1;

  const phan = [dau, ban];
  if(t.phienBan >= 2) phan.push(nutCheDo(hop));
  if(luot.la.length > 1){
    const tom = the("div", "tom-tat"), xem = the("button", "nut-phu", "Xem thông điệp chung");
    xem.type = "button";
    xem.onclick = () => { chung.scrollIntoView({block:"start"}); chung.focus({preventScroll:true}); };
    tom.append(the("h3", "", "Tóm tắt"));
    if(t.tomLa){
      const ul = the("ul");
      ul.append(...t.tomLa.map(([vi, ten, y]) => { const li = the("li"); li.append(the("strong", "", vi + ": "), `${ten}, ${y}.`); return li; }));
      tom.append(ul, dongNhan("", "Việc có thể làm", t.viecTom), xem);
    }else if(t.tom) tom.append(...t.tom.map(c => the("p", "", c)), xem);
    else{
      if(t.chung.length) tom.append(the("p", "", t.chung[0]));
      else if(t.phienBan === 2) tom.append(the("p", "", t.truyen[0]));
      tom.append(the("p", "", "Việc có thể làm: " + t.goiY[1]), xem);
    }
    phan.push(tom);
  }
  hop.replaceChildren(...phan, doc, chung);
}

function veLuotGanDay(){
  const ds = docKho().luot.filter(l => l.kieu !== "ngay" && KIEU[l.kieu]).slice(-5).reverse();
  $("ganDay").hidden = !ds.length;
  $("dsGanDay").replaceChildren(...ds.map(l => {
    const li = the("li"), a = the("a", "", `${new Date(l.luc).toLocaleString("vi-VN",{dateStyle:"short",timeStyle:"short"})} · ${KIEU[l.kieu].ten} · ${CHU_DE[l.chuDe]}${l.cauHoi ? " · " + l.cauHoi : ""}`);
    a.href = "#luot/" + l.id;
    li.append(a);
    return li;
  }));
  const homNay = docKho().luot.filter(l => l.kieu !== "ngay" && l.ngay === maNgay(new Date())).length;
  $("nhacNghi").hidden = homNay < 3;
}

let vuaLat = null;
let luotChuaLuu = null;   // dùng khi trình duyệt chặn lưu trữ

// id rỗng thì hiện ô chọn, có id thì hiện kết quả đã lưu.
function hienTrai(id){
  let luot = id && (docKho().luot.find(l => l.id === id) || (luotChuaLuu?.id === id ? luotChuaLuu : null));
  if(luot && luot.kieu !== "ngay" && !KIEU[luot.kieu]) luot = null;
  dongChonLa();
  $("formTrai").hidden = !!luot;
  $("ketQua").hidden = !luot;
  $("traiMoi").hidden = !luot;
  if(luot){
    // Lá hôm nay được xem lại như một lượt một lá.
    const xem = luot.kieu === "ngay"
      ? {...luot, kieu:"mot", chuDe:"tongQuan", luc:thoiDiem(luot), tongHop:tongHop("mot", luot.la, "tongQuan", "")} : luot;
    hienKetQua(xem, luot !== luotChuaLuu);
    if(luot !== luotChuaLuu) $("ketQua").append(ghiKemLuot(luot.id));
    const moi = the("a", "nut", "Trải lượt mới");
    moi.href = "#trai-bai";
    const cuoi = the("p", "giua-trang");
    cuoi.append(moi);
    $("ketQua").append(cuoi);
    $("ketQua").classList.toggle("vua-lat", luot.id === vuaLat);   // chỉ lật hoạt cảnh ngay sau khi rút
    vuaLat = null;
  }
  veLuotGanDay();
}

// Bấm câu gợi ý chỉ điền sẵn ô chọn. Người xem vẫn tự bấm rút.
function veCauHoi(){
  const xoaChon = () => {
    $("daChon").textContent = "";
    $("dsGoiY").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", "false"));
  };
  for(const [ma,nhom] of Object.entries(CAU_HOI)){
    const nut = the("button", "nut-phu", nhom.ten);
    nut.type = "button";
    nut.setAttribute("aria-expanded", "false");
    nut.onclick = () => {
      const mo = nut.getAttribute("aria-expanded") !== "true";
      $("dsNhomHoi").querySelectorAll("button").forEach(b => b.setAttribute("aria-expanded", "false"));
      nut.setAttribute("aria-expanded", mo);
      $("daChon").textContent = "";
      $("dsGoiY").replaceChildren(...(mo ? nhom.ds : []).map(([cau,kieu]) => {
        const b = the("button", "goi-y");
        b.type = "button";
        b.setAttribute("aria-pressed", $("cauHoi").value === cau);
        b.append(the("span", "", cau), the("small", "", KIEU[kieu].ten));
        b.onclick = () => {
          xoaChon();
          b.setAttribute("aria-pressed", "true");
          $("cauHoi").value = cau;
          $("chuDe").value = ma;
          $("formTrai").elements.kieu.value = kieu;
          $("daChon").textContent = "Đã chọn sẵn kiểu " + KIEU[kieu].ten + " cho câu này. Bạn vẫn đổi được bên dưới.";
          $("formTrai").querySelector("[type=submit]").scrollIntoView({block:"center", behavior:"smooth"});
        };
        return b;
      }));
    };
    $("dsNhomHoi").append(nut);
  }
  $("cauHoi").oninput = xoaChon;
}

function khoiDongTraiBai(){
  veCauHoi();
  for(const [ma,k] of Object.entries(KIEU)){
    const nhan = the("label", "chon-kieu"), o = the("input");
    o.type = "radio"; o.name = "kieu"; o.value = ma; o.checked = ma === "ba";
    nhan.append(o, the("strong", "", k.ten), the("span", "phu", k.moTa));
    $("dsKieu").append(nhan);
  }
  // Chỉ cho chọn chủ đề đã có lời đọc cho đủ cả bộ.
  for(const [ma,ten] of Object.entries(CHU_DE))
    if(BAI.every(l => yCuaLa(l,ma).xuoi && yCuaLa(l,ma).nguoc)) $("chuDe").append(new Option(ten, ma));
  $("formTrai").onsubmit = e => {
    e.preventDefault();
    moChonLa({kieu:new FormData(e.target).get("kieu"), chuDe:$("chuDe").value, cauHoi:$("cauHoi").value.trim()});
  };
  $("quayLai").onclick = () => { hienTrai(); $("formTrai").querySelector("[type=submit]").focus(); };
  $("xaoLai").onclick = () => moChonLa(dangChon);
  $("latBai").onclick = () => {
    const {kieu, chuDe, cauHoi, bo, chon} = dangChon;
    const luot = traiBai(kieu, chuDe, cauHoi, chon.map(i => bo[i]));
    vuaLat = luot.id;
    themLuot(luot);
    if(!docKho().luot.some(l => l.id === luot.id)) luotChuaLuu = luot;
    location.hash = "luot/" + luot.id;
    scrollTo(0, 0);
  };
}
