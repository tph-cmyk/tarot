// Hiển thị hai chế độ đọc. Cả hai dùng chung một lượt rút và một bản phân tích (luot.tongHop).
const KHOA_CHE_DO = "tarot.cheDo";
const layCheDo = () => { try{ return localStorage.getItem(KHOA_CHE_DO) === "sau" ? "sau" : "de"; }catch{ return "de"; } };

function nutCheDo(hop){
  const khung = the("div", "chon-che-do"), ghi = the("p", "phu");
  const hang = the("div", "hang giua-hang");
  const dat = ma => {
    hop.classList.toggle("che-do-sau", ma === "sau");
    hop.classList.toggle("che-do-de", ma === "de");
    hang.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ma === ma));
    ghi.textContent = ma === "de" ? "Lời đời thường, có ví dụ. Dành cho người mới." : "Biểu tượng, truyền thống và căn cứ của từng kết luận.";
    try{ localStorage.setItem(KHOA_CHE_DO, ma); }catch{}
  };
  for(const [ma,ten] of [["de","Easy Reading"],["sau","Deep Reading"]]){
    const b = the("button", "nut-phu", ten);
    b.type = "button"; b.dataset.ma = ma; b.onclick = () => dat(ma);
    hang.append(b);
  }
  khung.append(hang, ghi);
  dat(layCheDo());
  return khung;
}

function dongNhan(lop, nhan, noi){
  const p = the("p", lop);
  p.append(the("b", "", nhan + ": "), noi);
  return p;
}

const GHI_CHU_DA_HIEN = new WeakMap();   // ghi chú chung chỉ hiện một lần trong mỗi lượt
// Thêm phần riêng của từng chế độ vào ô giải nghĩa của một lá.
function themHaiCheDo(muc, d, i, kieu, chuDe, t){
  const l = BAI.find(b => b.id === d.id), chieu = d.nguoc ? "nguoc" : "xuoi", k = d.nguoc ? 1 : 0;
  // Lượt lưu trước D2 không dùng nội dung lá mới, để hiện như lúc lưu.
  KHUNG.bat = t?.ban === "D2"; queueMicrotask(() => KHUNG.bat = true);
  const an = typeof MOI_THE !== "undefined" && MOI_THE.has(l.id) && t?.ban !== "D2";
  const mau = an ? undefined : MAU_LA[l.id], c = mau?.[d.nguoc ? "n" : "x"], S = an ? undefined : SAU_LA[l.id];
  const d13 = ["D1.3","D2"].includes(t?.ban), haiTang = d13 || t?.ban === "D1.2";
  const x = {l, nguoc:d.nguoc, vai:VAI[kieu][i], chuDe, an};
  const cach = t?.cach?.[i];
  if(c && S){
    muc.querySelector(".y-cu")?.remove();   // câu chủ đề cũ chồng nghĩa với câu mới
    if(TU_KHOA_V31[l.id] && d.nguoc) muc.querySelector(".tu-khoa").textContent = TU_KHOA_V31[l.id];
  }
  const loi = d13 && !an ? LOI_LA[l.id]?.[d.nguoc ? "n" : "x"] : "";
  if(loi) muc.append(dongNhan("", "Lá nói", loi));
  muc.append(dongNhan("", loi ? "Với bạn, ở ô này" : "Ở ô này", haiTang ? cauTaiO(x, d13) : theoViTri(x)));

  const de = the("div", "chi-de"), sau = the("div", "chi-sau");
  const moi = ["D1","D1.1"].includes(t?.ban);   // lượt lưu trước D1 giữ cách bày cũ
  // Từ D1.1, câu hỏi ở mỗi ô đi theo chủ đề. Lượt cũ giữ câu cũ.
  const kl = an || typeof KET_LA === "undefined" ? undefined : KET_LA[l.id]?.[d.nguoc ? "n" : "x"][chuDe];
  const hoiCuaO = goc => !["D1.1","D1.2","D1.3","D2"].includes(t?.ban) ? goc : kl?.[0] || (["tongQuan","sucKhoe","banThan"].includes(chuDe) ? hopChuDe(goc, chuDe) : "");
  const daGhi = (moi || haiTang) ? (GHI_CHU_DA_HIEN.get(t) || GHI_CHU_DA_HIEN.set(t, {}).get(t)) : {};
  if(i === 0) daGhi.nguoc = daGhi.lon = daGhi.viDu = null;
  const lanDau = ma => { if(!moi && !haiTang) return true; if(daGhi[ma] != null && daGhi[ma] !== i) return false; daGhi[ma] = i; return true; };
  if(d.nguoc && lanDau("nguoc")) de.append(the("p", "phu", "Lá ngược là lá quay đầu xuống. Nó không có nghĩa là xấu."));
  if(l.arcana === "major" && lanDau("lon")) de.append(the("p", "phu", "Ẩn chính là 22 lá nói về các chủ đề lớn."));
  if(c && S && moi){
    const viDu = c.vd.replace(/^Ví dụ: /, "");
    const nghia = the("p", "", c.de), ngo = cach ? the("p", "", cach.de) : null;
    const vd = the("p", "phu", ["Ví dụ cho dễ hình dung: ", "Chẳng hạn, ", "Thử hình dung thế này: "][i % 3] + viDu);
    const chua = the("p", "phu", GIOI_HAN[l.id][k]), hoi = hoiCuaO(c.hoi) ? the("p", "", hoiCuaO(c.hoi)) : null;
    const thuTu = [[nghia, ngo, vd, chua, hoi], [nghia, ngo, chua, hoi, vd], [ngo, nghia, hoi, vd, chua]][i % 3];
    de.append(...thuTu.filter(Boolean));
    if(lanDau("viDu")) de.append(the("p", "phu", "Các ví dụ chỉ để hình dung, không phải chuyện của bạn."));
  }
  if(c && S){
   if(haiTang){
    // Tầng 1: điều lá nói khá rõ, hướng đọc còn bỏ ngỏ và giới hạn. Câu hỏi nằm ở tầng 2 và Deep.
    if(!d13) de.append(dongNhan("", "Điều lá nói", c.de));
    if(cach) de.append(the("p", "", cach.de));
    de.append(dongNhan("phu", "Ví dụ để hình dung", c.vd.replace(/^Ví dụ: /, "")), dongNhan("phu", "Chưa nói được", GIOI_HAN[l.id][k]));
   }else if(!moi){
    de.append(the("p", "", c.de));
    if(cach) de.append(the("p", "", cach.de));
    de.append(dongNhan("phu", "Ví dụ để dễ hình dung, không phải chuyện của bạn", c.vd.replace(/^Ví dụ: /, "")),
      dongNhan("phu", "Điều lá này chưa nói được", GIOI_HAN[l.id][k]),
      dongNhan("", "Tự hỏi", c.hoi));
   }

    const nhom = (ten, ...con) => sau.append(the("h4", "", ten), ...con.filter(Boolean));
    // Lượt mới gộp nguồn vào ngay chi tiết trong tranh. Lượt lưu trước đó giữ cách bày cũ.
    const gon = !!t?.tomLa, chiXacNhan = h => /^Waite tả (đúng|cả hai)/.test(h[1] || "");
    const thay = the("ul");
    thay.append(...S.hinh.map(h => the("li", "", h[0] + "." + (gon && chiXacNhan(h) ? " Waite cũng tả chi tiết này." : ""))));
    const coSo = the("ul");
    S.hinh.filter(h => h[1] && !(gon && chiXacNhan(h))).forEach(h => coSo.append(the("li", "", /^Waite/.test(h[1])
      ? "Waite (1911): " + h[1].replace(/^Waite:?\s*/, "") + "."
      : "Truyền thống, chưa có nguồn đối chiếu: " + h[1] + ".")));
    nhom("1. Điều nhìn thấy trong tranh", thay);
    nhom("2. Ý nghĩa có cơ sở từ nguồn", gon ? the("p", "", S.waiteHinh) : dongNhan("", "Waite tả tranh", S.waiteHinh), coSo,
      dongNhan("", "Lời bói của Waite", mau.waite[d.nguoc ? "n" : "x"]),
      dongNhan("", "Cách đọc hiện đại, nhận định của TAROTÉ, chưa đối chiếu sách cụ thể", S.hienDai[k]),
      the("p", "phu", mau.waite.ghi));
    const trang = the("ul");
    trang.append(...S.hinh.map(h => the("li", "", h[2] + ".")));
    nhom("3. Cách TAROTÉ đọc trong ô này",
      dongNhan("", "Ý cốt lõi", COT_LOI[l.id][k]), gon ? null : dongNhan("", "Trong ô này", theoViTri(x)),
      dongNhan("", "Từ hình đến nghĩa", mau.viSao), trang,
      dongNhan("", d.nguoc ? "Vì sao lá ngược đọc vậy" : "Phân tích", (d.nguoc ? c.loai + ". " : "") + c.sau),
      dongNhan("", "Vì sao chọn cách này", cach ? cach.sau : S.chon[k]),
      cach ? null : dongNhan("", "Khi nào đọc khác", S.khac[k]),
      dongNhan("", "Giới hạn", GIOI_HAN[l.id][k]),
      dongNhan("phu", "Ví dụ minh họa, không phải kết luận", c.vd.replace(/^Ví dụ: /, "")),
      the("p", "phu", S.he));
    const a = the("a", "", "Nguồn Waite");
    a.href = NGUON_WAITE; a.target = "_blank"; a.rel = "noopener";
    sau.append(a);
  }else{
    const chua = "Lá này chưa có nội dung đầy đủ cho hai chế độ.";
    de.append(dongNhan("", "Việc có thể làm", l.viec[chieu]), hoiCuaO(l.hoi) ? dongNhan("", "Tự hỏi", hoiCuaO(l.hoi)) : "", the("p", "phu", chua));
    sau.append(dongNhan("", "Tranh", l.bieuTuong), dongNhan("", "Nguyên tố", l.nguyenTo || "Không gắn theo bốn chất."), the("p", "phu", chua));
  }
  muc.append(de, sau);
}

function veThongDiep(chung, t){
  const doan = cau => the("p", "", cau);
  const de = the("div", "chi-de"), sau = the("div", "chi-sau");
  if(t.phienBan === 3){
    de.append(...t.easy.map(doan));
    for(const {h, p} of t.deep){
      sau.append(the("h3", "", h), ...p.map(({t:cau, cc, dong}) => {
        if(dong){
          const hop = the("div", "the-la-sau");
          hop.append(the("p", "tieu-de-the", cau), ...dong.map(([nhan, noi]) => dongNhan("", nhan, noi)));
          return hop;
        }
        const e = doan(cau);
        if(cc) e.append(the("span", "can-cu", "Căn cứ: " + cc));
        return e;
      }));
    }
  }else{   // lượt lưu theo bản 2: giữ nguyên lời đã lưu
    de.append(...t.truyen.map(doan));
    sau.append(...t.truyen.map(doan));
    const ketLuan = [...t.chung, ...t.lienKet, ...t.mauThuan];
    if(ketLuan.length){
      const ul = the("ul");
      ul.append(...ketLuan.map(cau => {
        const li = the("li", "", cau);
        li.append(the("span", "can-cu", "Căn cứ: " + t.canCu[cau]));
        return li;
      }));
      sau.append(the("h3", "", "Mối liên hệ và căn cứ"), ul);
    }
  }
  chung.append(de, sau);
}
