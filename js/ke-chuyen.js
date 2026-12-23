// Đợt D1.3: thông điệp xuyên suốt của Easy Reading. Phần từng vị trí nằm ở ô của từng lá.
// Kết luận (lá, ô, chủ đề, mối nối, lá ngược) do luan-giai.js tính và dùng chung với Deep.
const thuongDau = s => s ? s[0].toLowerCase() + s.slice(1) : s;

// Câu hỏi hay việc làm của lá chưa viết theo chủ đề chỉ được dùng khi không lạc sang chuyện khác.
const CHU_KHAC = {
  tien:/tiền|của cải|chi tiêu|khoản(?!g)|lương|món nợ|mua sắm/i,
  viec:/công việc|sếp|đồng nghiệp|dự án|nghề|công ty/i,
  tinh:/tình cảm|người yêu|hẹn hò|tình yêu|người ấy/i
};
const LOAI_TRU = {tinhYeu:["tien","viec"], congViec:["tinh"], taiChinh:["tinh"], banThan:["tien","viec","tinh"]};
const hopChuDe = (s, chuDe) => s && !(LOAI_TRU[chuDe] || []).some(k => CHU_KHAC[k].test(s)) ? s : "";

// Chọn cách nói: xoay theo lượt, tránh cách đã dùng ở vài lượt gần nhất.
function taoChon(hat, truoc){
  const dung = {};
  return {dung, chon(ten, ds){
    const n = ds.length;
    let h = hat;
    for(const c of ten) h = (h * 31 + c.charCodeAt(0)) % 100003;
    const daDung = truoc.map(d => d && d[ten]).filter(v => v !== undefined).reverse();   // mới nhất đứng đầu
    let i = h % n, tot = -1;
    for(let k = 0; k < n; k++){
      const j = (h + k) % n, tuoi = daDung.indexOf(ds[j][0]);
      const diem = tuoi < 0 ? 1000 - k : tuoi;
      if(diem > tot){ tot = diem; i = j; }
    }
    dung[ten] = ds[i][0];
    return ds[i][1];
  }};
}
// Mỗi mục là [khóa, giá trị]. Khóa dùng để nhớ đã dùng cách nào.
const muc = (...ds) => ds.map((v, i) => [String(i), v]);

const netCua = x => {
  const k = x.nguoc ? "n" : "x";
  if(typeof DAC_DIEM !== "undefined" && DAC_DIEM[x.l.id] && !DAC_DIEM[x.l.id][k].du) return "";
  return (typeof NET_LA === "undefined" ? undefined : NET_LA[x.l.id]?.[k]) || "";
};
const capNet = (a, b) => typeof NET_DOI === "undefined" ? undefined : NET_DOI[a + "|" + b] || NET_DOI[b + "|" + a];

// Câu ở ô của một lá (tầng 1). Dùng câu kể theo chủ đề nếu lá có, không thì câu theo vị trí.
function cauTaiO(x, d13){
  const cot = {hienTai:0, daQua:1, huongDi:2}[x.vai];
  let k = cot === undefined ? "" : keLa(x, cot);
  if(d13 && cot !== undefined && typeof AP_DUNG !== "undefined") k = doiKhung(AP_DUNG[[x.l.id, x.nguoc ? "n" : "x", x.chuDe, cot].join("|")]) || k;
  return k || theoViTri(x).replace(/^Lá này gợi tới /, (x.l.ten + (x.nguoc ? " ngược" : "") + " nói về "));
}

// Tầng 2: tìm điều nối cả lượt. Chỉ dùng nét, chủ đề chung và cặp lá có sẵn căn cứ.
function timMach({ds, n, chuDe, cach, moiNoi, tim}){
  if(n === 1) return {loai:"mot", x:ds[0]};
  const chac = ds.filter(x => netCua(x) && cach[x.i]?.ma !== "chua");
  const qua = tim("daQua"), toi = tim("huongDi") || tim("sapToi");
  const lienKet = moiNoi.find(m => !m.nhan && m.doi && m.kind !== "tuongDong");
  if(qua && toi && chac.includes(qua) && chac.includes(toi)){
    const a = netCua(qua), b = netCua(toi);
    if(a !== b && NET_CHUYEN.includes(a + ">" + b))
      return {loai:"chuyen", a:qua, b:toi, giua:tim("hienTai"), lienKet};
  }
  // Thế giằng: ưu tiên chỗ vướng đối với lời khuyên, rồi hiện tại đối với các ô khác.
  const uuTien = ["canTro|khuyen","hienTai|huongDi","hienTai|canTro","goc|khuyen","hienTai|khuyen"];
  const cap = [];
  chac.forEach((a,i) => chac.slice(i+1).forEach(b => {
    if(!capNet(netCua(a), netCua(b))) return;
    const d = Math.min(...[a.vai + "|" + b.vai, b.vai + "|" + a.vai].map(k => uuTien.indexOf(k)).map(v => v < 0 ? 99 : v));
    cap.push({a, b, d});
  }));
  cap.sort((p,q) => p.d - q.d);
  if(cap.length) return {loai:"giang", a:cap[0].a, b:cap[0].b, lienKet};
  const nhom = {};
  chac.forEach(x => (nhom[netCua(x)] ??= []).push(x));
  const chung = Object.entries(nhom).filter(([, g]) => g.length > 1).sort((p,q) => q[1].length - p[1].length)[0];
  if(chung) return {loai:"chung", net:chung[0], ds:chung[1], lienKet};
  // Lá chưa có nét: chỉ gộp khi hai lá thật sự chung một nhãn chủ đề.
  const noiChac = lienKet && lienKet.doi.every(i => chac.includes(ds[i]));
  if(noiChac) return {loai:"noi", a:ds[lienKet.doi[0]], b:ds[lienKet.doi[1]], lienKet};
  const ho = {};
  chac.forEach(x => { if(HO_NET[netCua(x)]) (ho[HO_NET[netCua(x)]] ??= []).push(x); });
  const hoChung = Object.entries(ho).filter(([, g]) => g.length > 1).sort((p,q) => q[1].length - p[1].length)[0];
  if(hoChung) return {loai:"ho", ho:hoChung[0], ds:hoChung[1], lienKet};
  const conLai = ds.filter(x => !netCua(x) && cach[x.i]?.ma !== "chua");
  for(const x of conLai) for(const nhan of x.nhan || []){
    const g = ds.filter(y => (y.nhan || []).includes(nhan) && cach[y.i]?.ma !== "chua");
    if(g.length > 1) return {loai:"chuDe", nhan, ds:g};
  }
  return {loai:"rieng"};
}

// Điểm chung rộng của một họ nét, nói bằng lời thường.
const HO_NOI = {tai:"đều có phần nặng và thu vào", sang:"đều có phần sáng và mở ra", dong:"đều có phần chuyển động"};

function keEasy(o){
  const {ds, n, chuDe, chon:laKhuyen, dap, ghi, moiNoi, cach, hat, truoc, tim, goiLa} = o;
  const c = taoChon(hat, truoc || []);
  const ten = goiLa;
  const lietKe = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " và " + a.at(-1);
  const m = timMach(o);
  const net = x => NET[netCua(x)];
  const ngamCua = x => net(x)?.ngam[chuDe] || net(x)?.ngam.banThan || "";
  const cau = [], canCu = [], nhac = new Set();
  let tom = "", dang = "";   // dang: điều đáng ngẫm, đặt sau phần thân
  const them = (...t) => cau.push(...t.filter(Boolean));
  const noiHinh = (a, b) => {
    const l = m.lienKet; if(!l) return "";
    if(a && ![a, b].every(x => l.doi.includes(x.i))) return "";
    const mau = typeof NOI_GON === "undefined" ? undefined : NOI_GON[l.de];
    if(!a) l.doi.forEach(i => nhac.add(ds[i]));
    return mau ? mau.replace("{0}", ten(ds[l.doi[0]])).replace("{1}", ten(ds[l.doi[1]])) : l.de;
  };
  const ngoai = dung => ds.filter(x => !dung.includes(x) && netCua(x) && cach[x.i]?.ma !== "chua");
  const ngamHo = (h, cd) => HO[h].ngam[cd] || HO[h].ngam.banThan;

  if(m.loai === "mot"){
    const x = m.x; nhac.add(x);
    // Tầng 1 đã nói nghĩa của lá. Ở đây chỉ thêm điều chưa nói.
    if(cach[x.i]?.ma === "chua") them("Lá còn nhiều hướng đọc, nên mình không chốt thay bạn.", dap?.vai === "khuyen" ? "" : x.hoi);
    else if(dap?.vai === "khuyen") them(x.chot);
    else if(x.chot) them(x.chot);
    else them(`${ten(x)} nói về ${x.y}.`);
    tom = x.y;
  }else if(m.loai === "chuyen"){
    const {a, b, giua} = m, A = net(a).ten, B = net(b).ten;
    [a, b].forEach(x => nhac.add(x));
    const g = giua && cach[giua.i]?.ma !== "chua" ? giua : null; if(g) nhac.add(g);
    them(c.chon("chuyen", muc(
      `Ở phía đã qua, ${ten(a)} nói về ${a.y}.`,
      `Phía đã qua là ${ten(a)}, với ${a.y}.`,
      `Lượt này bắt đầu từ ${ten(a)}, nói về ${a.y}.`)));
    if(g) them(c.chon("giua", muc(`Đến hiện tại, ${ten(g)} đưa ${g.y} ra trước mắt.`, `Ở giữa là ${ten(g)}, nói về ${g.y}.`)));
    them(c.chon("cuoi", muc(`Phía trước, ${ten(b)} chuyển sang ${b.y}.`, `Phía trước là ${ten(b)}, với ${b.y}.`)));
    them(noiHinh(a, b));
    dang = capNet(netCua(a), netCua(b))?.[chuDe] || ngamCua(b);
    them(c.chon("khongQua", muc("Thứ tự này không có nghĩa điều trước sinh ra điều sau.", "Hướng ấy còn đang mở, chưa phải lời hứa.")));
    tom = `chuyển từ ${A} sang ${B}`;
    canCu.push("Nét và thứ tự ô. Việc gom nét là diễn giải của TAROTÉ.", `${ten(a)} là ${A}.`, `${ten(b)} là ${B}.`);
  }else if(m.loai === "giang"){
    const {a, b} = m; [a, b].forEach(x => nhac.add(x));
    them(c.chon("giang", muc(
      `${ten(a)} và ${ten(b)} đang kéo về hai phía.`,
      `Có một thế giằng giữa ${ten(a)} và ${ten(b)}.`,
      `Điều đáng nhìn nhất là ${ten(a)} và ${ten(b)} không cùng hướng.`)));
    them(c.chon("haiBen", muc(`${ten(a)} đứng ở phía ${a.y}. ${ten(b)} đứng ở phía ${b.y}.`, `Một bên là ${a.y}. Bên kia là ${b.y}.`)));
    them(DIEM_DOI[netCua(a) + "|" + netCua(b)] || DIEM_DOI[netCua(b) + "|" + netCua(a)]);
    dang = capNet(netCua(a), netCua(b))[chuDe] || capNet(netCua(a), netCua(b)).banThan;
    const k = ngoai([a, b])[0];
    if(k){ nhac.add(k); them(c.chon("thu", muc(`${ten(k)} không đứng về bên nào. Lá này thêm ${k.y}.`, `Ngoài thế giằng ấy, ${ten(k)} thêm ${k.y}.`))); }
    tom = `thế giằng giữa ${net(a).ten} và ${net(b).ten}`;
    canCu.push(`Nét do TAROTÉ gán.`, `${ten(a)} là ${net(a).ten}.`, `${ten(b)} là ${net(b).ten}.`);
  }else if(m.loai === "chung" || m.loai === "ho"){
    const g = m.ds.slice(0, 3), ho = m.loai === "ho", T = ho ? HO[m.ho].ten : NET[m.net].ten;
    g.forEach(x => nhac.add(x));
    them(c.chon(m.loai, ho
      ? muc(`${lietKe(g.map(ten))} ${HO_NOI[m.ho]}.`)
      : muc(`${lietKe(g.map(ten))} cùng chạm tới một điều.`, `Có một sợi chung ở ${lietKe(g.map(ten))}.`)));
    if(!ho) them(`Đó là ${T}.`);
    if(!ho) g.slice(0, 2).forEach((x, i) => them(i ? `Còn ${ten(x)} nói về ${x.y}.` : `${ten(x)} nói về ${x.y}.`));
    them(noiHinh());
    if(ho) them("Chuyện của mỗi lá vẫn khác nhau, bạn đọc riêng từng ô.");
    const k = ngoai(g)[0];
    if(k){ nhac.add(k); them(`Riêng ${ten(k)} đi hướng khác, về ${k.y}.`); }
    dang = ho ? "" : NET[m.net].ngam[chuDe] || NET[m.net].ngam.banThan;
    tom = T;
    canCu.push(ho ? `Nét do TAROTÉ gán, gom thành họ. Họ này là ${T}.` : `Nét do TAROTÉ gán. Nét chung là ${T}.`);
  }else if(m.loai === "noi"){
    const [i, j] = m.lienKet.doi, mau = BO_SUNG[m.lienKet.de];
    nhac.add(ds[i]); nhac.add(ds[j]);
    if(mau) them(mau.replace("{0}", ten(ds[i])).replace("{1}", ten(ds[j])));
    else them(noiHinh());
    const k = ds.find(x => !nhac.has(x) && cach[x.i]?.ma !== "chua");
    if(k){ nhac.add(k); them(`${ten(k)} nói chuyện riêng, về ${k.y}.`); }
    tom = `${ten(m.a)} đi cùng ${ten(m.b)}`;
    canCu.push("Mối nối do TAROTÉ viết cho đúng cặp lá này, dựa trên tranh hoặc nghĩa.");
  }else if(m.loai === "chuDe"){
    const g = m.ds.slice(0, 3); g.forEach(x => nhac.add(x));
    const cau = `${lietKe(g.map(ten))} cùng chạm tới ${CHU_DE_NHAN[m.nhan]}.`;
    them(...(cau.split(/\s+/).length > 20 ? [`${lietKe(g.map(ten))} cùng một chủ đề.`, `Đó là ${CHU_DE_NHAN[m.nhan]}.`] : [cau]), "Đó chỉ là trùng chủ đề, chưa phải mối liên hệ giữa các lá.");
    tom = CHU_DE_NHAN[m.nhan];
    canCu.push("Trùng nhãn chủ đề do trang đặt cho từng lá.");
  }else{
    // Không kể lại nghĩa từng lá vì các ô phía trên đã nói.
    them(c.chon("rieng", muc(
      "Các lá này không chung một mạch, nên mình không ghép thành chuyện.",
      "Mình không thấy sợi chung đủ rõ giữa các lá.",
      "Lượt này là vài chuyện riêng đặt cạnh nhau.")));
    them(c.chon("rieng2", muc("Bạn cứ đọc mỗi ô như một ghi chú riêng.", "Ô nào chạm tới bạn nhất thì dừng lại ở đó.")));
    tom = "vài chuyện riêng, không chung mạch";
    canCu.push("Không có cặp nét, họ nét, mối nối hay nhãn chung đủ căn cứ.");
  }

  // Câu hỏi nhắm vào một ô: lá ở ô đó phải có mặt trong phần tổng hợp.
  if(n > 1 && dap && dap.vai !== "khuyen" && dap.x && !nhac.has(dap.x) && cach[dap.x.i]?.ma !== "chua"){
    them(`Về ${dap.ten}, mình nhìn ${ten(dap.x)}. Lá này nói về ${dap.x.y}.`);
  }
  // Lá còn nhiều hướng đọc không được dùng làm căn cứ tổng hợp.
  const mo = n > 1 ? ds.filter(x => cach[x.i]?.ma === "chua") : [];
  if(mo.length) them(`${lietKe(mo.map(ten))} còn nhiều hướng đọc.`, "Mình không dựa vào đó để kết luận.");
  if(dang){
    // Câu "Đáng ngẫm là ..." đổi khung theo lượt để không mở đầu giống nhau.
    const y = dang.replace(/^Đáng ngẫm là /, "");
    dang = y === dang ? dang : c.chon("khungNgam", muc("Đáng ngẫm là ", "Điều mình muốn bạn ngẫm là ", "Chỗ nên nghĩ thêm là ")) + y;
    cau.push(dang);
  }

  // Việc làm chỉ đưa vào khi người hỏi hỏi nên làm gì.
  let ket = null;
  if(dap?.vai === "khuyen" && laKhuyen.viecKet){
    them(`Bạn hỏi nên làm gì, mình lấy từ ${ten(laKhuyen)}. ${laKhuyen.viecKet}`);
    ket = {loai:"viec", cau:laKhuyen.viecKet, i:laKhuyen.i};
  }
  const mach = cau.slice();
  const ghiDau = ghi[0] ? c.chon("ghi" + ghi[0].ma, muc(...ghi[0].de)) : "";
  const ghiSau = ghi[1] && !(ghi[0].ma === "nguoi" && ghi[1].ma === "cokhong") ? c.chon("ghi" + ghi[1].ma, muc(...ghi[1].de)) : "";

  // Đoạn: ghi chú về câu hỏi cùng phần thân, rồi điều đáng ngẫm và việc làm.
  const tatCa = [ghiDau, ...mach, ghiSau].filter(Boolean);
  const moc = dang ? tatCa.indexOf(dang) : -1;
  const doan = moc > 0 ? [tatCa.slice(0, moc), tatCa.slice(moc)] : [tatCa];
  const easy = doan.map(d => d.join(" ")).filter(Boolean);
  c.dung.cauTruc = m.loai;
  return {easy, dung:c.dung, ket, mach:{loai:m.loai, cau:mach, canCu, tom}};
}
