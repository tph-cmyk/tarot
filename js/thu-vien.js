// Trang chủ, thư viện 78 lá và trang chi tiết từng lá.
const NHOM_LA = [["", "Tất cả"], ["major", "Ẩn chính"], ["wands", "Gậy"], ["cups", "Cốc"], ["swords", "Kiếm"], ["pents", "Tiền"]];
let nhomDangChon = "";
const SO_CHU = {mot:"at", 1:"at", hai:2, ba:3, bon:4, nam:5, sau:6, bay:7, tam:8, chin:9, muoi:10};

const boDau = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

function nutYeuThich(loai, id){
  const b = the("button", "nut-phu");
  const ve = co => { b.textContent = co ? "✦ Đã yêu thích" : "✧ Yêu thích"; b.setAttribute("aria-pressed", co); };
  b.type = "button";
  b.onclick = () => ve(doiYeuThich(loai, id));
  ve(dsYeuThich(loai).includes(id));
  return b;
}

function lienKet(href, chu, lop){
  const a = the("a", lop, chu);
  a.href = href;
  return a;
}

function oThuVien(l){
  const a = lienKet("#la/" + l.id, "", "o-thu-vien");
  const anh = anhLa(l, false);
  anh.querySelector("img").loading = "lazy";
  a.append(anh, the("span", "", l.ten), the("small", "phu", l.en));
  return a;
}

function locThuVien(){
  const tu = boDau($("timLa").value.trim());
  // Gõ số bằng chữ cũng tìm được: "mười gậy" thành "10 gay", "một cốc" thành "at coc".
  const tuSo = tu.replace(/^(mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi|1)(?=\s+(gay|coc|kiem|tien))/, s => SO_CHU[s]);
  const ds = BAI.filter(l => (!nhomDangChon || l.id.startsWith(nhomDangChon + "-")) && (!tu || [tu, tuSo].some(q => boDau(l.ten + " " + l.en).includes(q))));
  $("luoiLa").replaceChildren(...ds.map(oThuVien));
  $("soLa").textContent = ds.length ? ds.length + " lá" : "Không tìm thấy lá nào.";
}

function khoiDongThuVien(){
  $("locNhom").append(...NHOM_LA.map(([ma,ten]) => {
    const b = the("button", "nut-phu", ten);
    b.type = "button";
    b.setAttribute("aria-pressed", ma === nhomDangChon);
    b.onclick = () => {
      nhomDangChon = ma;
      [...$("locNhom").children].forEach(x => x.setAttribute("aria-pressed", x === b));
      locThuVien();
    };
    return b;
  }));
  $("timLa").oninput = locThuVien;
}

function hienLa(id){
  const i = BAI.findIndex(l => l.id === id);
  const hop = $("trangLa");
  if(i < 0){ hop.replaceChildren(the("p", "", "Không có lá này."), lienKet("#thu-vien", "Về thư viện")); return; }
  const l = BAI[i];
  const anh = anhLa(l, false), loiDoc = the("div");
  anh.classList.add("anh-lon");

  const chon = the("div", "hang");
  const ve = chieu => {
    [...chon.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.chieu === chieu));
    anh.classList.toggle("nguoc", chieu === "nguoc");
    loiDoc.replaceChildren(the("p", "phu", l.tuKhoa[chieu]));
    for(const [ma,ten] of Object.entries(CHU_DE)){
      const chu = yCuaLa(l, ma)[chieu];
      if(chu) loiDoc.append(the("h3", "", ten), the("p", "", chu));
    }
    const viec = the("div", "hop");
    viec.append(the("strong", "", "Một việc có thể làm"), the("span", "", l.viec[chieu]));
    loiDoc.append(viec);
  };
  for(const [chieu,ten] of [["xuoi","Lá xuôi"], ["nguoc","Lá ngược"]]){
    const b = the("button", "nut-phu", ten);
    b.type = "button"; b.dataset.chieu = chieu;
    b.onclick = () => ve(chieu);
    chon.append(b);
  }

  const dau = the("div", "dau");
  const nhom = l.chat ? "Ẩn phụ · chất " + l.chat + " · nguyên tố " + l.nguyenTo : "Ẩn chính · số " + (l.so);
  dau.append(the("h2", "", l.ten), the("p", "phu", l.en + " · " + nhom), nutYeuThich("la", l.id));

  const hoi = the("div", "hop");
  hoi.append(the("strong", "", "Câu hỏi để nghĩ thêm"), the("span", "", l.hoi));

  const qua = the("div", "hang cach-deu");
  const truoc = BAI[(i + BAI.length - 1) % BAI.length], sau = BAI[(i + 1) % BAI.length];
  qua.append(lienKet("#la/" + truoc.id, "← " + truoc.ten), lienKet("#thu-vien", "Thư viện"), lienKet("#la/" + sau.id, sau.ten + " →"));

  // Lá nào chưa viết phần biểu tượng thì bỏ qua mục này.
  const bieuTuong = the("div");
  if(l.bieuTuong) bieuTuong.append(the("h3", "", "Biểu tượng trong tranh"), the("p", "", l.bieuTuong));
  hop.replaceChildren(dau, anh, bieuTuong, chon, loiDoc, hoi, qua);
  ve("xuoi");
}

const anhCommons = l => "https://commons.wikimedia.org/wiki/Special:FilePath/" + l.anh + "?width=500";

// Đổi tranh trong một khung. Mất mạng thì khung còn tên lá.
function datAnh(khung, l, nguoc){
  khung.classList.toggle("nguoc", nguoc);
  khung.querySelector("b").textContent = l.ten;
  const anh = khung.querySelector("img");
  anh.hidden = false;
  anh.onerror = () => anh.hidden = true;
  anh.src = anhCommons(l);
}

// Ô lá riêng chỉ hiện lá khi người xem đã rút. Ô nổi bật chỉ để đọc, không tạo lượt rút.
function hienTrangChu(){
  const luot = luotHomNay(khoaNgay);
  const d = luot?.la[0], rieng = d && BAI.find(b => b.id === d.id);
  $("oCaNhan").classList.toggle("da-rut", !!rieng);
  $("anhRieng").hidden = !rieng;
  $("tinHomNay").textContent = rieng ? rieng.ten + (d.nguoc ? " · ngược" : "") : "Bạn chưa rút lá";
  $("loiRieng").textContent = rieng
    ? rieng.tongQuan[d.nguoc ? "nguoc" : "xuoi"].split(/(?<=[.?])\s+/)[0]
    : "Hít một hơi, nghĩ về ngày hôm nay rồi lật lá của bạn.";
  $("nutNgay").textContent = rieng ? "Xem lời đọc của bạn" : "Rút lá của bạn";
  if(rieng) datAnh($("anhRieng"), rieng, d.nguoc);

  // Bỏ ba lá đã nằm trên tranh đầu trang và lá bạn vừa rút để không lặp.
  const tranh = ["major-02", "major-17", "major-18"];
  const chon = BAI.filter(l => l.arcana === "major" && !tranh.includes(l.id) && l.id !== d?.id);
  const so = [...khoaNgay].reduce((a,c) => (a * 31 + c.charCodeAt(0)) % 9973, 0);
  const noi = chon[so % chon.length];
  $("tenNoiBat").textContent = noi.ten;
  $("enNoiBat").textContent = noi.en;
  $("loiNoiBat").textContent = noi.tongQuan.xuoi.split(/(?<=[.?])\s+/)[0];
  $("nutNoiBat").href = "#la/" + noi.id;
  datAnh($("khungNoiBat"), noi, false);
}
