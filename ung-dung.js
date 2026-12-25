// js/chu-cu.js
// Chữ đã sửa ngày 23/12/2026: [chữ mới, chữ cũ]. Lượt lưu trước lần sửa vẫn hiện đúng chữ lúc lưu, không đổi theo dữ liệu mới.
// Nằm ở phần mã, không ở phần dữ liệu, để mã mới vẫn chạy khi trình duyệt còn giữ tệp dữ liệu cũ.
// Mục thứ ba là số bản chữ khi sửa, để trống là bản 1. Lượt lưu ở bản nào thì chỉ trả lại các chữ sửa sau bản đó.
// Bản 3 là lời Easy viết liền đoạn trong data/easy-moi.js. Thiếu tệp đó thì trang vẫn ở bản 2.
const BAN_CHU = typeof EASY_MOI === "undefined" ? 2 : 3;
const CHU_CU = [
  ["Thử xem chuyện có bắt nguồn từ","Thử xem gốc có phải là",2],
  ["khoản vay đã được nhận quá dễ dãi","khoản vay đã dễ dãi",2],
  ["vững nếu không tiêu để phô trương","vững nếu không phô",2],
  ["khoản ổn định do mình gây dựng","khoản ổn do mình gây",2],
  ["chút vốn để gây dựng","chút vốn để gây",2],
  ["là không còn thấy ý nghĩa","là không thấy nghĩa",2],
  ["là công việc thiếu ý nghĩa","là thiếu nghĩa",2],
  ["bị cái lợi che mắt","bị lợi che",2],
  ["vì các khoản đến hạn dồn lại","vì khoản đến hạn dồn",2],
  ["quyền lợi bị che khuất","quyền lợi khuất",2],
  ["có điều níu chân bạn","có điều níu",2],
  ["có lợi ích bị giấu","có lợi ích giấu",2],
  ["hành trình đi tìm ý nghĩa","hành trình đi tìm nghĩa",2],
  ["sự tỉnh ra khỏi mơ mộng","sự tỉnh ra khỏi mơ",2],
  ["việc chăm sóc chính mình","việc chăm mình",2],
  ["một khoản đã bỏ công đầu tư bị hụt","một khoản đầu tư công đã hụt",2],
  ["cách sống cho người khác nhìn","sự sống cho người khác nhìn",2],
  ["tìm đường tắt để kiếm tiền","tìm đường kiếm tắt",2],
  ["sợ mất người ấy nếu cứng rắn","sợ mất nếu cứng",2],
  ["Diễn hạnh phúc có thể làm bạn cạn sức","Diễn hạnh phúc có thể làm cạn",2],
  ["lòng tin bị lung lay","lòng tin bị lung"],
  ["lòng tin đã bị lung lay","lòng tin đã bị lung"],
  ["một lời đồn đã làm lòng tin lung lay","một lời đồn đã làm lung"],
  ["tiếng vỗ tay có thể làm bạn chông chênh","tiếng vỗ tay có thể chông"],
  ["vào một người có thể làm bạn chông chênh","vào một người có thể chông"],
  ["khi rời thì đỡ chông chênh","khi rời thì đỡ chông"],
  ["để vui có thể làm bạn chông chênh","để vui có thể chông"],
  ["cùng lúc có thể làm bạn chông chênh","cùng lúc có thể chênh"],
  ["ấm lại hoặc còn chông chênh","ấm lại hoặc còn chênh"],
  ["xét quá khắt khe","xét quá khắt"],
  ["chọn lệch và khắt khe","chọn lệch và khắt"],
  ["Khắt khe với mình quá","Khắt với mình quá"],
  ["giọng khắt khe trong đầu","giọng khắt trong đầu"],
  ["chọn khắt khe và cố chấp","chọn khắt và cố chấp"],
  ["thành lạnh, khắt khe hoặc cố chấp","thành lạnh, khắt hoặc cố chấp"],
  ["Khắt khe, cố chấp,","Khắt, cố chấp,"],
  ["đang khắt khe hơn cần","đang khắt hơn cần"],
  ["giọng khắt khe với mọi thứ","giọng khắt với mọi thứ"],
  ["nhận một sự giúp đỡ và","nhận một sự giúp và"],
  ["bắt đầu nhận sự giúp đỡ","bắt đầu nhận sự giúp"],
  ["Nhận lại một sự giúp đỡ thay","Nhận lại một sự giúp thay"],
  ["chặn luôn sự giúp đỡ","chặn luôn sự giúp"],
  ["đi kèm sự giúp đỡ","đi kèm sự giúp"],
  ["bạn đã được ai đó giúp","một sự giúp đã đỡ bạn"],
  ["Sự giúp đỡ này kèm","Sự giúp này kèm"],
  ["nhiều hướng nghề cùng mở ra","nhiều hướng nghề đang lượn"],
  ["hoặc tin làm chùn lại","hoặc tin làm chùn"],
  ["sự nghi ngờ và ngại nói","sự nghi và ngại nói"],
  ["đang khép lòng và nghi ngờ","đang khép và nghi"],
  ["sự nghi ngờ và ôm đồm trong tình cảm","sự nghi và ôm trong tình"],
  ["nóng ruột và dễ nghi ngờ","nóng ruột và dễ nghi"],
  ["được kể thật hay mà","được kể rất hay mà"],
  ["nghe một đề nghị có vẻ quá đẹp","nghe một đề nghị nghe rất đẹp"],
  ["còn mới đang gõ cửa","còn rất mới đang gõ cửa"],
  ["đang soi thật kỹ,","đang soi rất kỹ,"],
  ["nên hỏi thẳng một câu.","một câu hỏi thẳng rất đáng."],
  ["lá ngược nặng nề. Ngày nay","lá ngược rất nặng. Ngày nay"]
];
const traChuCu = (s, ban = 0) => CHU_CU.reduce((a, [moi, cu, tu = 1]) => tu > ban ? a.split(moi).join(cu) : a, s);

;
// js/luu-tru.js
// Lưu lượt rút trên trình duyệt. Lượt đã lưu không bao giờ bị rút lại.
// Dạng lưu: {phienBan:2, luot:[{id, ngay, luc, kieu, la:[{id, nguoc}]}]}
const KHO = "tarot.v2";

function maNgay(d){ return [d.getFullYear(), d.getMonth()+1, d.getDate()].join("-"); }

// Một mục hỏng không được làm cả trang ngừng chạy: bỏ mục đó khi đọc, và giữ bản gốc ở tarot.v2.loi.
const luotDung = l => !!l && typeof l.id === "string" && Array.isArray(l.la) && l.la.length > 0 && l.la.every(d => !!d && typeof d.id === "string");
const ghiDung = g => !!g && typeof g.id === "string" && typeof g.noiDung === "string";
function locKho(k, raw){
  const luot = k.luot.filter(luotDung), nhatKy = mang(k.nhatKy).filter(ghiDung);
  if(luot.length !== k.luot.length || (k.nhatKy && nhatKy.length !== k.nhatKy.length)){
    try{ localStorage.setItem(KHO + ".loi", raw); }catch{}
    k.luot = luot;
    if(k.nhatKy) k.nhatKy = nhatKy;
  }
  return k;
}

function docKho(){
  const trong = {phienBan:2, luot:[]};
  try{
    const raw = localStorage.getItem(KHO);
    if(raw){
      try{
        const k = JSON.parse(raw);
        if(Array.isArray(k.luot)) return locKho(k, raw);
      }catch{}
      localStorage.setItem(KHO + ".loi", raw);   // dữ liệu hỏng thì giữ một bản trước khi ghi đè
      return trong;
    }
    return chuyenBanCu(trong);
  }catch{ return trong; }   // trình duyệt chặn lưu trữ
}

// Bản cũ lưu {ngay, la: vị trí trong danh sách, nguoc}. Thứ tự data/ giữ đúng thứ tự cũ.
function chuyenBanCu(kho){
  let cu;
  try{ cu = JSON.parse(localStorage.getItem("tarot")); }catch{ return kho; }
  if(cu && cu.ngay && BAI[cu.la]){
    kho.luot.push({id:"cu-" + cu.ngay, ngay:cu.ngay, luc:null, kieu:"ngay", la:[{id:BAI[cu.la].id, nguoc:!!cu.nguoc}]});
    ghiKho(kho);
  }
  return kho;
}

function ghiKho(kho){
  try{ localStorage.setItem(KHO, JSON.stringify(kho)); return true; }catch{ return false; }
}

function luotHomNay(ngay){
  return docKho().luot.find(l => l.kieu === "ngay" && l.ngay === ngay && BAI.some(b => b.id === l.la[0].id)) || null;
}

function themLuot(luot){
  const kho = docKho();
  kho.luot.push(luot);
  ghiKho(kho);
}

// Yêu thích và nhật ký nằm chung kho với các lượt rút.
function mang(x){ return Array.isArray(x) ? x : []; }
const dsYeuThich = loai => mang(docKho().yeuThich?.[loai]);
function doiYeuThich(loai, id){
  const kho = docKho();
  const yt = kho.yeuThich ||= {la:[], luot:[]};
  yt[loai] = mang(yt[loai]);
  yt[loai] = yt[loai].includes(id) ? yt[loai].filter(x => x !== id) : [...yt[loai], id];
  ghiKho(kho);
  return dsYeuThich(loai).includes(id);
}

const dsNhatKy = () => docKho().nhatKy || [];
// Ghi mới khi không có id, sửa khi có id. Trả về false nếu không lưu được.
function luuNhatKy(noiDung, luotId, id){
  const kho = docKho(), ds = kho.nhatKy ||= [];
  const cu = id && ds.find(g => g.id === id);
  if(cu) cu.noiDung = noiDung;
  else ds.push({id:Date.now().toString(36) + Math.random().toString(36).slice(2,6), luc:new Date().toISOString(), luotId:luotId || null, noiDung});
  return ghiKho(kho);
}
// Chữ đang viết dở, giữ tới khi lưu xong. Sang trang khác hay tải lại trang vẫn còn.
const KHO_NHAP = "tarote.vietDo";
let chuNhap = {};
try{ chuNhap = JSON.parse(sessionStorage.getItem(KHO_NHAP)) || {}; }catch{}
function giuNhap(khoa, chu){
  if(chu) chuNhap[khoa] = chu; else delete chuNhap[khoa];
  try{ sessionStorage.setItem(KHO_NHAP, JSON.stringify(chuNhap)); }catch{}
}
function xoaNhatKy(id){
  const kho = docKho();
  kho.nhatKy = (kho.nhatKy || []).filter(g => g.id !== id);
  ghiKho(kho);
}
function xoaLuot(id){
  const kho = docKho();
  kho.luot = kho.luot.filter(l => l.id !== id);
  if(kho.yeuThich) kho.yeuThich.luot = mang(kho.yeuThich.luot).filter(x => x !== id);
  (kho.nhatKy || []).forEach(g => { if(g.luotId === id) g.luotId = null; });   // ghi chép vẫn giữ
  ghiKho(kho);
}

const co = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
// Gộp tệp sao lưu vào dữ liệu đang có. Mục trùng id giữ bản đang có, không ghi đè.
function nhapKho(vanBan){
  const moi = JSON.parse(vanBan);
  if(moi?.phienBan !== 2 || !Array.isArray(moi.luot)) throw new Error("sai dạng");
  const kho = docKho(), coLa = id => BAI.some(b => b.id === id);
  const kq = {luot:0, nhatKy:0};
  for(const l of moi.luot){
    const hopLe = l && typeof l.id === "string" && typeof l.ngay === "string" && Array.isArray(l.la) && l.la.every(d => coLa(d?.id))
      && (l.kieu === "ngay" ? l.la.length === 1 : co(KIEU, l.kieu) && KIEU[l.kieu].viTri.length === l.la.length && co(CHU_DE, l.chuDe));
    if(!hopLe || kho.luot.some(x => x.id === l.id)) continue;
    if(l.cauHoi && typeof l.cauHoi !== "string") l.cauHoi = "";   // tệp bị sửa tay
    kho.luot.push(l); kq.luot++;
  }
  kho.luot.sort((a,b) => (+thoiDiem(a) || 0) - (+thoiDiem(b) || 0));   // ngày hỏng xếp cuối lịch sử
  const nk = kho.nhatKy ||= [];
  for(const g of Array.isArray(moi.nhatKy) ? moi.nhatKy : [])
    if(g && typeof g.id === "string" && typeof g.noiDung === "string" && !nk.some(x => x.id === g.id)){ nk.push(g); kq.nhatKy++; }
  nk.sort((a,b) => (Date.parse(a.luc) || 0) - (Date.parse(b.luc) || 0));   // ghi chép cũ nhập vào không nhảy lên đầu
  const yt = kho.yeuThich ||= {la:[], luot:[]};
  for(const loai of ["la","luot"])
    yt[loai] = [...new Set([...mang(yt[loai]), ...mang(moi.yeuThich?.[loai]).filter(x => typeof x === "string")])];
  if(!ghiKho(kho)) throw new Error("hết chỗ");
  return kq;
}

// Lượt chuyển từ bản cũ, hoặc nhập từ tệp có giờ hỏng, thì chỉ có ngày.
const coGio = l => !!l.luc && !isNaN(new Date(l.luc));
function chuLuc(l, dai){
  const d = thoiDiem(l), kieu = dai ? "long" : "short";
  if(isNaN(d)) return "không rõ giờ";
  return coGio(l) ? d.toLocaleString("vi-VN", {dateStyle:kieu, timeStyle:"short"}) : d.toLocaleDateString("vi-VN", dai ? {dateStyle:"long"} : undefined);
}
function thoiDiem(l){
  if(coGio(l)) return new Date(l.luc);
  const [n,t,g] = String(l.ngay).split("-").map(Number);
  return new Date(n, t-1, g);
}

;
// js/ke-chuyen.js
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
  if(x.lech) return "";   // chỉ bản chữ 3 đặt cờ này, xem NET_LECH trong ke-moi.js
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
    if([[a, b], [b, a]].some(([p, q]) => p.vai === "daQua" && q.vai === "hienTai" && NET_CHUYEN.includes(netCua(p) + ">" + netCua(q)))) return;   // đã qua rồi tới hiện tại, đúng chiều chuyển, thì không phải thế giằng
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
  for(const x of conLai) for(const nhan of x.nhanNoi || x.nhan || []){
    const g = ds.filter(y => (y.nhanNoi || y.nhan || []).includes(nhan) && cach[y.i]?.ma !== "chua");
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
  const lietKe = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " và " + a[a.length - 1];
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
  // Quan hệ đã nêu ở Deep thì Easy nói cùng một loại quan hệ, không nói khác đi.
  const manh = moiNoi.filter(q => q.cap && q.kind !== "tuongDong");
  const noiCap = (x, y) => manh.find(q => q.cap === [x.i, y.i].sort().join());
  const quanHe = q => ({doiLap:"có hai hướng nghĩa trái nhau", boSung:"có liên hệ về nghĩa"})[q.kind] || "giống nhau về hình hoặc chủ đề";
  const haiLa = q => q.cap.split(",").map(i => ten(ds[+i])).join(" và ");
  // Đã nói hai lá trái nhau hay liên hệ thì phải nói rõ ở điểm nào. Mỗi cặp chỉ nói một lần.
  const daRo = new Set();
  const roHon = q => {
    if(daRo.has(q.cap)) return "";
    daRo.add(q.cap);
    if(q.keo){
      const [[i, X], [j, Y]] = q.keo, gop = `${ten(ds[i])} nghiêng về ${X}, còn ${ten(ds[j])} nghiêng về ${Y}.`;
      return gop.split(/\s+/).length > 20 ? `${ten(ds[i])} nghiêng về ${X}. ${ten(ds[j])} nghiêng về ${Y}.` : gop;
    }
    const mau = (typeof NOI_GON === "undefined" ? undefined : NOI_GON[q.de]) || BO_SUNG[q.de];
    if(mau && q.doi) return mau.replace("{0}", ten(ds[q.doi[0]])).replace("{1}", ten(ds[q.doi[1]]));
    return /hai mặt gần nhau/.test(q.de) ? "" : q.de;   // câu này không thêm điều gì mới
  };
  // Câu giải thích đã gọi tên cả hai lá thì không cần câu dẫn nữa.
  const noiRo = (dau, q) => {
    const ro = roHon(q), duTen = !q.keo && !/^(Hai lá này vẫn|Riêng )/.test(dau) && q.cap.split(",").every(i => ro.includes(ten(ds[+i])));
    return duTen ? ro : [dau, ro].filter(Boolean).join(" ");
  };
  const capTrong = g => manh.find(q => q.cap.split(",").every(i => g.includes(ds[+i])));
  const cauThem = (k, q) => `${noiRo(`${haiLa(q)} ${quanHe(q)}.`, q)} ${ten(k)} nói về ${k.y}.`;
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
    if(g) them(c.chon("giua", muc(`Đến hiện tại, ${ten(g)} cho thấy ${g.y}.`, `Ở giữa là ${ten(g)}, nói về ${g.y}.`)));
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
    them(c.chon("haiBen", muc(`${ten(a)} nói về ${a.y}. Còn ${ten(b)} nói về ${b.y}.`, `Một bên là ${a.y}. Bên kia là ${b.y}.`)));
    them(DIEM_DOI[netCua(a) + "|" + netCua(b)] || DIEM_DOI[netCua(b) + "|" + netCua(a)]);
    dang = capNet(netCua(a), netCua(b))[chuDe] || capNet(netCua(a), netCua(b)).banThan;
    if(noiCap(a, b)?.kind === "boSung") them(noiRo("Hai lá này vẫn có liên hệ về nghĩa.", noiCap(a, b)));
    const k = ngoai([a, b])[0];
    if(k){
      nhac.add(k);
      // Cùng nét với một bên, hoặc chỉ ngược với bên kia, thì lá này đứng về bên ấy.
      const K = netCua(k), nguocA = !!capNet(K, netCua(a)), nguocB = !!capNet(K, netCua(b));
      const phia = K === netCua(a) || (nguocB && !nguocA) ? a : K === netCua(b) || (nguocA && !nguocB) ? b : null;
      const lech = phia ? [noiCap(k, phia)].find(q => q?.kind === "doiLap") : noiCap(k, a) || noiCap(k, b);
      them(lech ? cauThem(k, lech) : phia ? `${ten(k)} cùng phía với ${ten(phia)}. Lá này nói về ${k.y}.`
        : c.chon("thu", muc(`${ten(k)} không đứng về bên nào. Lá này thêm ${k.y}.`, `Ngoài thế giằng ấy, ${ten(k)} thêm ${k.y}.`)));
    }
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
    const hinh = noiHinh(), qh = m.lienKet;
    if(hinh && !qh.doi.every(v => hinh.includes(ds[v].l.ten))) them(`${haiLa(qh)} ${quanHe(qh)}.`);
    them(hinh);
    if(ho) them("Chuyện của mỗi lá vẫn khác nhau, bạn đọc riêng từng ô.");
    const nguoc = manh.filter(q => q.kind === "doiLap" && q !== qh && q.cap.split(",").every(i => g.includes(ds[+i])));
    const giua = nguoc.length > 1 && g.find(x => nguoc.every(q => q.cap.split(",").includes(String(x.i))));   // một lá trái với nhiều lá còn lại
    if(giua) them(`Dù vậy, ${ten(giua)} có hướng nghĩa trái với ${lietKe(g.filter(x => x !== giua && noiCap(x, giua)?.kind === "doiLap").map(ten))}.`, ...nguoc.slice(0, 1).map(roHon));
    else nguoc.forEach(q => them(noiRo(g.length === 2 ? `Dù vậy, hai lá này ${quanHe(q)}.` : `Dù vậy, ${haiLa(q)} ${quanHe(q)}.`, q)));
    const k = ngoai(g).find(x => !m.ds.includes(x));
    if(k){
      nhac.add(k);
      const q = g.map(x => noiCap(k, x)).find(q => q?.kind === "boSung");
      // Mối nối đã nêu ở câu trên thì chỉ nói thêm về lá, không nhắc lại.
      them(q && q === qh ? `${ten(k)} nói về ${k.y}.` : q ? cauThem(k, q) : `Riêng ${ten(k)} đi hướng khác, về ${k.y}.`);
    }
    dang = ho ? "" : NET[m.net].ngam[chuDe] || NET[m.net].ngam.banThan;
    tom = T;
    canCu.push(ho ? `Nét do TAROTÉ gán, gom thành họ. Họ này là ${T}.` : `Nét do TAROTÉ gán. Nét chung là ${T}.`);
  }else if(m.loai === "noi"){
    const [i, j] = m.lienKet.doi, mau = BO_SUNG[m.lienKet.de];
    nhac.add(ds[i]); nhac.add(ds[j]);
    if(mau) them(mau.replace("{0}", ten(ds[i])).replace("{1}", ten(ds[j])));
    else{
      const cau = noiHinh();
      if(![i, j].every(v => cau.includes(ds[v].l.ten))) them(`${ten(ds[i])} và ${ten(ds[j])} có liên hệ về nghĩa.`);
      them(cau);
    }
    const k = ds.find(x => !nhac.has(x) && cach[x.i]?.ma !== "chua");
    if(k){
      nhac.add(k);
      const q = [ds[i], ds[j]].map(x => noiCap(k, x)).find(q => q?.kind === "boSung");
      them(q ? cauThem(k, q) : `${ten(k)} nói chuyện riêng, về ${k.y}.`);
    }
    tom = `${ten(m.a)} đi cùng ${ten(m.b)}`;
    canCu.push("Mối nối do TAROTÉ viết cho đúng cặp lá này, dựa trên tranh hoặc nghĩa.");
  }else if(m.loai === "chuDe"){
    const g = m.ds.slice(0, 3); g.forEach(x => nhac.add(x));
    const cau = `${lietKe(g.map(ten))} cùng chạm tới ${CHU_DE_NHAN[m.nhan]}.`;
    them(...(cau.split(/\s+/).length > 20 ? [`${lietKe(g.map(ten))} cùng một chủ đề.`, `Đó là ${CHU_DE_NHAN[m.nhan]}.`] : [cau]));
    const trong = capTrong(g), khac = manh[0];
    if(trong) them(noiRo(`${g.length === 2 ? "Hai lá này" : haiLa(trong)} còn ${quanHe(trong)}.`, trong));
    else if(khac) them("Đó chỉ là trùng chủ đề.", noiRo(`Riêng ${haiLa(khac)} ${quanHe(khac)}.`, khac));
    else them("Đó chỉ là trùng chủ đề, chưa phải mối liên hệ giữa các lá.");
    tom = CHU_DE_NHAN[m.nhan];
    canCu.push("Trùng nhãn chủ đề do trang đặt cho từng lá.");
  }else{
    // Không kể lại nghĩa từng lá vì các ô phía trên đã nói.
    // Cả lượt không chung mạch nhưng có một cặp nối được ở Deep thì Easy cũng phải nhắc.
    const q = manh[0] || moiNoi.find(q => q.cap);
    if(q){
      them("Cả lượt không chung một mạch.", noiRo(`Riêng ${haiLa(q)} ${quanHe(q)}.`, q));
    }else them(c.chon("rieng", muc(
      "Các lá này không chung một mạch, nên mình không ghép thành chuyện.",
      "Mình không thấy sợi chung đủ rõ giữa các lá.",
      "Lượt này là vài chuyện riêng đặt cạnh nhau.")));
    them(c.chon("rieng2", muc("Bạn cứ đọc mỗi ô như một ghi chú riêng.", "Ô nào chạm tới bạn nhất thì dừng lại ở đó.")));
    tom = "vài chuyện riêng, không chung mạch";
    canCu.push(q ? "Không có nét chung đủ căn cứ cho cả lượt. Căn cứ của cặp lá này nằm ở phần Các lá nói gì với nhau." : "Không có cặp nét, họ nét, mối nối hay nhãn chung đủ căn cứ.");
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

;
// js/ke-moi.js
// Bản chữ 3: Thông điệp xuyên suốt viết thành lời kể liền. Mối nối vẫn do timMach trong ke-chuyen.js tìm, ở đây chỉ đổi cách nói.
// Lượt và lá hôm nay lưu từ bản chữ cũ vẫn dùng keEasy.
const GHI_MOI = {
  nguoi:["Người ấy nghĩ gì thì lá bài không đọc được, nên mình chỉ nói phần của bạn.","Lá bài không nhìn được vào lòng người khác. Bạn đọc mấy dòng này để hiểu phía mình thì hợp hơn."],
  gio:["Chuyện bao giờ thì lá bài không biết được. Bạn đọc để nhìn lại chuyện của mình thì hợp hơn.","Lá bài không cho biết ngày giờ, nên mình chỉ nói về hướng chuyện đang đi."],
  cokhong:["Có hay không thì lá bài không trả lời thay bạn được, chỉ có vài điều đáng để ý thôi.","Mình không chốt được có hay không từ lá bài. Bạn xem đây như vài điều để cân thêm."],
  lech:["Câu bạn hỏi nghiêng về {ve}, nên mình đọc theo hướng đó.","Mình thấy bạn đang hỏi về {ve}, nên đọc các lá theo hướng ấy."],
  mo:["Bạn hỏi vài chuyện cùng lúc, nên mình đọc theo chủ đề bạn đã chọn."],
  rong:["Câu hỏi của bạn khá rộng, nên mình đọc theo bức tranh chung.","Bạn hỏi khá mở, nên mình không tự chọn thay bạn một chuyện cụ thể."]
};
// Mặt lá mà tên nét không đúng với lời của chính lá. Bản chữ 3 không dựa vào nét của các lá này để nối.
const NET_LECH = new Set("major-16n swords-04n wands-09 pents-14n major-07n major-08n wands-05n wands-08n wands-12n cups-10n swords-13n swords-09 major-18 wands-01n wands-13n major-10 major-20 cups-12n pents-13n wands-06 major-05 major-19 major-07 cups-07n wands-06n wands-02 pents-12n wands-03 major-11 cups-06n swords-14n swords-06 swords-10n swords-08n".split(" "));
const HO_MOI = {tai:"đều có phần nặng và muốn thu mình lại", sang:"đều có phần sáng và cởi mở", dong:"đều có gì đó đang chuyển động"};
// Tên đề tài để đứng sau chữ "chuyện".
const NHAN_MOI = {batdau:"bắt đầu", ketthuc:"kết thúc", matmat:"mất mát", nghi:"nghỉ ngơi", hanhdong:"bắt tay vào làm", cham:"chậm lại và chờ", xungdot:"va chạm", ganbo:"gắn bó", tachroi:"xa cách", thanhqua:"gặt hái", gang:"gánh nặng", kiemsoat:"nắm giữ", buong:"buông ra", ro:"nhìn cho rõ", mo:"chưa rõ ràng", chon:"lựa chọn", hoc:"học và rèn", tin:"hy vọng", lo:"lo âu", chiase:"cho và nhận", vui:"niềm vui", camxuc:"cảm xúc", doi:"đổi thay", vung:"giữ cho vững", noi:"lời ăn tiếng nói"};
// Việc có thể làm của một lá. Chủ đề sức khỏe chưa có câu riêng nên lấy câu ở chủ đề bản thân.
const viecMoi = x => {
  const k = x.nguoc ? "n" : "x", cd = x.chuDe === "sucKhoe" ? "banThan" : x.chuDe;
  return EASY_VIEC[x.l.id + k]?.[cd] || CHU_DE_LA[x.l.id]?.[k]?.[cd]?.[5] || x.viec;
};

// Nhãn chủ đề không khớp lời của lá. Bản chữ 3 không dùng nhãn này để nối, cả Easy lẫn Deep.
const NHAN_LECH = {"swords-10n":"batdau kiemsoat", "major-11n":"mo", "wands-02n":"mo", "cups-11n":"mo", "swords-01n":"mo", "swords-07":"mo", "cups-04":"nghi camxuc", "major-03":"chiase", "wands-10n":"chiase", "pents-05n":"chiase", "cups-13":"chiase", "pents-03":"chiase", "major-07n":"gang", "swords-02n":"gang ro", "pents-08n":"gang", "cups-13n":"gang", "major-14n":"gang", "major-07":"kiemsoat", "pents-06n":"kiemsoat", "pents-09n":"kiemsoat noi", "swords-08":"kiemsoat", "pents-01":"vung", "wands-03":"doi", "wands-04n":"doi", "pents-02":"doi", "major-20":"doi", "cups-12":"ganbo", "major-08n":"lo", "wands-06n":"lo", "wands-09n":"lo", "cups-09n":"lo", "wands-08n":"cham", "wands-11n":"cham", "cups-06n":"cham", "swords-03n":"cham", "swords-06n":"cham", "major-10n":"cham", "major-16n":"cham", "wands-05n":"buong", "major-12":"buong", "swords-09n":"tin", "cups-10n":"xungdot", "swords-12n":"xungdot", "pents-10n":"xungdot", "cups-03n":"noi", "cups-14n":"noi", "cups-12n":"camxuc", "swords-04n":"hanhdong", "major-20n":"lo", "pents-05":"tachroi"};
const nhanDung = x => { const bo = (NHAN_LECH[x.l.id + (x.nguoc ? "n" : "")] || "").split(" "); return x.nhan.filter(m => !bo.includes(m)); };

function keMoi(o){
  const {ds, n, chuDe, chon:laKhuyen, dap, ghi, moiNoi, cach, hat, truoc, goiLa:ten, tenVe} = o;
  ds.forEach(x => { x.lech = NET_LECH.has(x.l.id + (x.nguoc ? "n" : "")); });
  const c = taoChon(hat, truoc || []), tho = timMach(o);
  // Họ "chuyển động" gộp cả lá đứng khựng, họ "thu mình" gộp cả lá đang chờ. Chỉ nói hai lá giống nhau khi cả hai thật sự như vậy.
  const that = tho.loai === "ho" ? tho.ds.filter(x => ({dong:["doi","voi"], tai:["giu","nang","xuong"]}[tho.ho] || [netCua(x)]).includes(netCua(x))) : [];
  const m = tho.loai !== "ho" ? tho : that.length > 1 ? {...tho, ds:that} : {loai:"rieng", lienKet:tho.lienKet};
  const chon = (khoa, ...cau) => c.chon("m." + khoa, muc(...cau));
  const lietKe = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " và " + a[a.length - 1];
  const y = x => EASY_Y[x.l.id][x.nguoc ? "n" : "x"];
  const tenNet = x => EASY_NET[netCua(x)].ten, ngam = k => EASY_NET[k].ngam[chuDe] || EASY_NET[k].ngam.banThan;
  const doiNet = (a, b) => [a + "|" + b, b + "|" + a].find(k => EASY_NET_DOI[k]);
  const cau = [], canCu = [], nhac = new Set(), daNoi = new Set();
  const them = (...t) => cau.push(...t.filter(Boolean));
  let tom = "", dang = "";

  const manh = moiNoi.filter(q => q.cap && q.kind !== "tuongDong");
  const haiLa = q => q.cap.split(",").map(i => ds[+i]);
  const noiCap = (a, b) => manh.find(q => q.cap === [a.i, b.i].sort().join());
  // Một cặp lá có mối nối: nói thẳng nối ở đâu hoặc ngược nhau ở đâu. Mỗi cặp chỉ nói một lần.
  const cauCap = q => {
    if(!q || daNoi.has(q.cap)) return "";
    daNoi.add(q.cap);
    const [a, b] = haiLa(q); nhac.add(a); nhac.add(b);
    if(q.keo){
      const tenDe = s => NHAN_MOI[Object.keys(CHU_DE_NHAN).find(k => CHU_DE_NHAN[k] === s)] || s;
      const [[i, X], [j, Y]] = q.keo.map(([v, s]) => [v, tenDe(s)]);
      return chon("keo", `${ten(ds[i])} và ${ten(ds[j])} trái hướng nhau, một bên là chuyện ${X}, bên kia là ${Y}.`, `${ten(ds[i])} nghiêng về chuyện ${X}, còn ${ten(ds[j])} thì trái lại, nghiêng về ${Y}.`);
    }
    const khoa = x => x.l.id + (x.nguoc ? "n" : ""), [k, p, s] = [[khoa(a) + "|" + khoa(b), a, b], [khoa(b) + "|" + khoa(a), b, a]].find(([k]) => EASY_CAP[k]) || [];
    if(!q.doi || !k) return `${ten(a)} và ${ten(b)} có liên quan về ý, nhưng thứ tự các ô không cho biết điều nào có trước.`;
    return EASY_CAP[k].replace("{a}", ten(p)).replace("{b}", ten(s));
  };
  const ngoai = dung => ds.filter(x => !dung.includes(x) && netCua(x) && cach[x.i]?.ma !== "chua");
  const laRieng = x => { nhac.add(x); return chon("laRieng", `Riêng ${ten(x)} nói một chuyện khác, là ${y(x)}.`, `Còn ${ten(x)} đi hướng khác, về ${y(x)}.`); };

  if(m.loai === "mot"){
    const x = m.x; nhac.add(x);
    if(cach[x.i]?.ma === "chua") them("Lá này có vài cách hiểu, nên mình không chốt thay bạn.");
    else them(x.chot);
    if(x.hoi && dap?.vai !== "khuyen") them(chon("hoi", "Bạn thử mang theo một câu hỏi.", "Có một câu bạn thử tự hỏi mình.", "Nếu có vài phút yên tĩnh, bạn thử nghĩ về câu này."), x.hoi);
    if(!cau.length) them(`${ten(x)} nói về ${y(x)}.`);
    tom = y(x);
  }else if(m.loai === "chuyen"){
    const {a, b, giua} = m, A = tenNet(a), B = tenNet(b); nhac.add(a); nhac.add(b);
    const g = giua && cach[giua.i]?.ma !== "chua" ? giua : null; if(g) nhac.add(g);
    const d = chon("chuyen", 0, 1);
    if(d){
      them(`Đọc theo thứ tự các ô, lượt này đi từ ${A} sang ${B}.`, `Đoạn đầu thấy ở ${ten(a)}, đoạn sau thấy ở ${ten(b)}.`);
      if(g) them(`Đứng giữa là ${ten(g)}, nói về ${y(g)}.`);
    }else{
      them(`Phía đã qua, ${ten(a)} nghiêng về ${A}.`);
      if(g) them(`Ở giữa, ${ten(g)} nói về ${y(g)}.`);
      them(`Tới phía trước thì ${ten(b)} nghiêng về ${B}.`);
    }
    if(m.lienKet && [a, b].every(x => m.lienKet.doi.includes(x.i))) them(cauCap(m.lienKet));
    const k = doiNet(netCua(a), netCua(b));
    dang = k ? EASY_NET_DOI[k][chuDe] || EASY_NET_DOI[k].banThan : ngam(netCua(b));
    them(chon("khongQua", "Đây là thứ tự của các ô, chưa phải lời hứa rằng chuyện sẽ đi đúng như vậy.", "Hướng ấy vẫn còn mở, lá trước không quyết định lá sau."));
    tom = `chuyển từ ${A} sang ${B}`;
    canCu.push("Nét và thứ tự ô. Việc gom nét là diễn giải của TAROTÉ.", `${ten(a)} là ${A}.`, `${ten(b)} là ${B}.`);
  }else if(m.loai === "giang"){
    const {a, b} = m, k0 = doiNet(netCua(a), netCua(b)), [p, q] = k0.startsWith(netCua(a) + "|") ? [a, b] : [b, a];
    nhac.add(a); nhac.add(b);
    them(chon("giang", `${ten(p)} và ${ten(q)} đang kéo về hai phía. Một bên là ${y(p)}. Bên kia là ${y(q)}.`,
      `Có hai lá không cùng ý với nhau. ${ten(p)} nghiêng về ${tenNet(p)}, còn ${ten(q)} nghiêng về ${tenNet(q)}.`,
      `Chỗ đáng nhìn nhất là ${ten(p)} đứng cạnh ${ten(q)}. Một bên là ${y(p)}. Bên kia là ${y(q)}.`));
    dang = EASY_NET_DOI[k0][chuDe] || EASY_NET_DOI[k0].banThan;
    if(noiCap(a, b)?.kind === "boSung") them("Dù vậy, hai lá này vẫn có chỗ liên quan.", cauCap(noiCap(a, b)));
    const k = ngoai([a, b])[0];
    if(k){
      nhac.add(k);
      // Chỉ lá cùng nét với một bên mới được nói là cùng phía. Trái nét với đúng một bên thì nói là khác ý với bên ấy.
      const K = netCua(k), trai = [a, b].filter(x => doiNet(K, netCua(x)));
      const phia = K === netCua(a) ? a : K === netCua(b) ? b : null;
      const lech = phia ? [noiCap(k, phia)].find(q => q?.kind === "doiLap") : noiCap(k, a) || noiCap(k, b);
      them(lech ? cauCap(lech) : phia ? `${ten(k)} thì cùng phía với ${ten(phia)}, vì lá này nói về ${y(k)}.`
        : trai.length === 1 ? `${ten(k)} cũng khác ý với ${ten(trai[0])}, vì lá này nói về ${y(k)}.`
        : chon("thu", `Còn ${ten(k)} không nghiêng về bên nào, lá này nói về ${y(k)}.`, `Ngoài hai lá ấy ra, ${ten(k)} nói thêm về ${y(k)}.`));
    }
    tom = `hai phía, ${tenNet(a)} và ${tenNet(b)}`;
    canCu.push("Nét do TAROTÉ gán.", `${ten(a)} là ${tenNet(a)}.`, `${ten(b)} là ${tenNet(b)}.`);
  }else if(m.loai === "chung" || m.loai === "ho"){
    const g = m.ds.slice(0, 3), ho = m.loai === "ho", T = ho ? HO[m.ho].ten : EASY_NET[m.net].ten, L = lietKe(g.map(ten));
    g.forEach(x => nhac.add(x));
    them(ho ? `${L} ${HO_MOI[m.ho]}. Điểm chung ấy khá rộng, nên chuyện của mỗi lá vẫn là chuyện riêng.`
      : chon("chung", `${L} gặp nhau ở một chỗ, đó là ${T}.`, `Sợi dây nối ${L} là ${T}.`));
    them(cauCap(m.lienKet));
    const nguoc = manh.filter(q => q.kind === "doiLap" && !daNoi.has(q.cap) && haiLa(q).every(x => g.includes(x)));
    const giua = nguoc.length > 1 && g.find(x => nguoc.every(q => haiLa(q).includes(x)));   // một lá trái với nhiều lá còn lại
    if(giua){
      them(`Dù vậy, ${ten(giua)} có hướng trái với ${lietKe(g.filter(x => x !== giua && noiCap(x, giua)?.kind === "doiLap").map(ten))}.`, cauCap(nguoc[0]));
      nguoc.forEach(q => daNoi.add(q.cap));
    }else nguoc.forEach(q => them("Dù vậy, vẫn có chỗ chưa cùng ý.", cauCap(q)));
    const k = ngoai(g).find(x => !m.ds.includes(x) && !nhac.has(x));
    if(k){
      const q = g.map(x => noiCap(k, x)).find(q => q?.kind === "boSung");
      them(q ? cauCap(q) : laRieng(k));   // cặp đã nói ở trên thì cauCap trả về rỗng
    }
    dang = ho ? "" : ngam(m.net);
    tom = T;
    canCu.push(ho ? `Nét do TAROTÉ gán, gom thành họ. Họ này là ${T}.` : `Nét do TAROTÉ gán. Nét chung là ${T}.`);
  }else if(m.loai === "noi"){
    const [i, j] = m.lienKet.doi;
    them(cauCap(m.lienKet));
    const k = ds.find(x => !nhac.has(x) && cach[x.i]?.ma !== "chua");
    if(k){
      const q = [ds[i], ds[j]].map(x => noiCap(k, x)).find(q => q?.kind === "boSung");
      them(q ? cauCap(q) : laRieng(k));
    }
    tom = `${ten(m.a)} đi cùng ${ten(m.b)}`;
    canCu.push("Mối nối do TAROTÉ viết cho đúng cặp lá này, dựa trên tranh hoặc nghĩa.");
  }else if(m.loai === "chuDe"){
    const g = m.ds.slice(0, 3), L = lietKe(g.map(ten)); g.forEach(x => nhac.add(x));
    them(`${L} cùng nhắc tới chuyện ${NHAN_MOI[m.nhan] || CHU_DE_NHAN[m.nhan]}.`);
    const trong = manh.find(q => haiLa(q).every(x => g.includes(x))), khac = trong || manh[0];
    if(khac) them(cauCap(khac));
    else them(chon("trung", "Mới là trùng đề tài thôi, chưa đủ để nói các lá liên quan với nhau.", "Trùng đề tài vậy thôi, mỗi lá vẫn kể một chuyện riêng."));
    tom = CHU_DE_NHAN[m.nhan];
    canCu.push("Trùng nhãn chủ đề do trang đặt cho từng lá.");
  }else{
    const q = manh[0] || moiNoi.find(q => q.cap);
    if(q) them(chon("riengCap", "Cả lượt không có một mạch chung, chỉ có hai lá đáng đọc cạnh nhau.", "Các lá không gom lại thành một chuyện, nhưng có hai lá nên đọc cùng nhau."), cauCap(q));
    else them(chon("rieng", "Mấy lá này nói về những chuyện khác nhau, nên mình không ghép thành một câu chuyện.", "Mình không thấy điều gì đủ rõ để nối các lá lại, nên không cố ghép.", "Lượt này giống vài mẩu chuyện riêng đặt cạnh nhau hơn là một câu chuyện liền."));
    them(chon("rieng2", "Bạn cứ đọc từng ô, ô nào giống chuyện của mình nhất thì dừng lại ở đó.", "Ô nào làm bạn nghĩ nhiều nhất thì bắt đầu từ ô ấy.", "Không nối được cũng không sao, từng ô vẫn có chuyện của nó.", "Đọc xong, bạn thử xem ô nào làm mình muốn đọc lại."));
    tom = "vài chuyện riêng, không chung mạch";
    canCu.push(q ? "Không có nét chung đủ căn cứ cho cả lượt. Căn cứ của cặp lá này nằm ở phần Các lá nói gì với nhau." : "Không có cặp nét, họ nét, mối nối hay nhãn chung đủ căn cứ.");
  }

  // Câu hỏi nhắm vào một ô: lá ở ô đó phải có mặt trong phần tổng hợp.
  if(n > 1 && dap && dap.vai !== "khuyen" && dap.x && !nhac.has(dap.x) && cach[dap.x.i]?.ma !== "chua")
    them(`Bạn hỏi về ${dap.ten} thì xem kỹ ${ten(dap.x)}. Lá này nói về ${y(dap.x)}.`);
  // Lá còn nhiều hướng đọc không được dùng làm căn cứ tổng hợp.
  const mo = n > 1 ? ds.filter(x => cach[x.i]?.ma === "chua") : [];
  if(mo.length) them(`${lietKe(mo.map(ten))} có vài cách hiểu, nên mình không dựa vào đó để kết luận.`);
  if(dang) cau.push(dang);
  let ket = null;
  if(dap?.vai === "khuyen" && laKhuyen.viecKet){
    const dau = n > 1 ? `Nếu muốn bắt đầu từ một việc, bạn thử gợi ý của ${ten(laKhuyen)}.` : "Nếu muốn bắt đầu từ một việc, bạn thử điều này.";
    them(dau, laKhuyen.viecKet);
    ket = {loai:"viec", cau:laKhuyen.viecKet, i:laKhuyen.i};
    if(!dang) dang = dau;
  }
  const mach = cau.slice(), cauGhi = g => chon("ghi." + g.ma, ...GHI_MOI[g.ma]).replace("{ve}", tenVe || "");
  const gc = ghi.length > 1 ? ghi.filter(g => g.ma !== "rong") : ghi;   // đã có ghi chú rõ hơn thì thôi câu "khá rộng"
  const hai = gc[1] && !(gc[0].ma === "nguoi" && gc[1].ma === "cokhong");
  const dau = gc.slice(0, hai ? 2 : 1).map(cauGhi).join(" ");
  const moc = dang ? mach.indexOf(dang) : -1;
  const easy = [dau, ...(moc > 0 ? [mach.slice(0, moc), mach.slice(moc)] : [mach]).map(d => d.join(" "))].filter(Boolean);
  c.dung.cauTruc = m.loai;
  return {easy, dung:c.dung, ket, mach:{loai:m.loai, cau:mach, canCu, tom, nhac:[...daNoi]}};
}

;
// js/luan-giai.js
// Phân tích chung cho cả hai chế độ đọc. Mỗi kết luận đi kèm căn cứ.
const VAI = {
  mot:["hienTai"],
  ba:["daQua","hienTai","huongDi"],
  nam:["hienTai","canTro","goc","khuyen","huongDi"],
  celtic:["hienTai","canTro","goc","daQua","mong","sapToi","ban","ngoai","mongLo","huongDi"]
};
const CHAT_CHU = {"Gậy":"hành động và nhiệt huyết", "Cốc":"cảm xúc và quan hệ", "Kiếm":"suy nghĩ và lời nói", "Tiền":"tiền bạc, công việc và cơ thể"};

const chieuCua = x => x.nguoc ? "nguoc" : "xuoi";
const tuKhoaChu = x => x.l.tuKhoa[chieuCua(x)].split(" · ").join(" và ").toLowerCase();
const goiLa = x => x.l.ten + (x.nguoc ? " ngược" : "");
// Tách câu mà không dùng cú pháp nhìn lùi: iPhone trước iOS 16.4 gặp nó là hỏng cả tệp mã.
const tachCau = t => t.replace(/([.?])\s+/g, "$1\n").split("\n");
const cauDau = t => tachCau(t)[0];
const mauLa = id => (typeof MAU_LA === "undefined" ? undefined : MAU_LA[id]);

// Đổi cụm mở đầu lặp khung ở câu vị trí. Giữ ý có điều kiện, chọn theo nội dung câu nên mỗi câu luôn ra một kiểu.
// $ là phần còn lại của câu. Kiểu có "không" ở cuối không dùng khi phần còn lại đã mang ý phủ định.
const KHUNG = {bat:true, gon:true};   // bat: lượt lưu trước D2 tắt để hiện như cũ. gon: lượt lưu trước đợt audit tắt, vì lý do đó
const KIEU_DANG = ["Hình như bạn đang $.","Thử xem bạn có đang $ không.","Lúc này, có lẽ bạn đang $.","Bạn dường như đang $.","Có khi bạn đang $.","Nhiều khi chính bạn đang $ mà không nhận ra."];
const KIEU_QUA = ["Trước đó, hình như $.","Nhìn lại, có lẽ $.","Hồi trước, có khi $.","Có lẽ $.","Thử nhớ xem có phải $ không.","Chuyện cũ có thể là $."];
const KHUNG_MO = [
  [/^(?:Trước đó|Ở đoạn trước|Trước đây), có thể (.+)\.$/, KIEU_QUA.slice(0,5)],
  [/^Có thể (một .+)\.$/, ["Hình như $.","Có lẽ $.","Nhìn lại, có khi $.","Trước đó, dường như $."]],
  [/^Bạn (?:có vẻ|có thể) đang (.+)\.$/, KIEU_DANG.slice(0,5)],
  [/^Bên dưới có thể là (.+)\.$/, ["Sâu hơn, có lẽ là $.","Gốc của chuyện có khi là $.","Đằng sau, hình như là $.","Nằm bên dưới có lẽ là $.","Thử xem gốc có phải là $ không.","Điều ít nói ra có thể là $."]],
  [/^Có thể bạn mong (.+)\.$/, ["Trong lòng, có lẽ bạn mong $.","Điều bạn chờ có khi là $.","Hình như bạn đang mong $.","Thử xem mình có mong $ không.","Bạn có thể đang ngầm mong $."]],
  [/^Quanh bạn có thể (.+)\.$/, ["Xung quanh, hình như $.","Chung quanh có khi $.","Quanh bạn, dường như $.","Bên ngoài, có lẽ $.","Nhìn quanh, bạn có thể thấy $."]]
];
function doiKhung(cau){
  if(!KHUNG.bat || !cau) return cau;
  return tachCau(cau).map(c => {
    for(const [mau, kieu] of KHUNG_MO){
      const m = c.match(mau);
      if(!m) continue;
      let h = 0; for(const ky of traChuCu(c)) h = (h * 31 + ky.codePointAt(0)) >>> 0;
      for(let j = 0; j < kieu.length; j++){
        const k = kieu[(h + j) % kieu.length];
        if(k.includes("$ không") && /(^| )(không|chưa)( |$)/.test(m[1])) continue;
        if(KHUNG.gon && /có khi \$/.test(k) && /^có /.test(m[1])) continue;
        if(k.startsWith("Nhìn quanh") && !/^có /.test(m[1])) continue;
        const moi = k.replace("$", () => m[1]);
        if(moi.split(/\s+/).length > 20) continue;
        const ro = moi.replace("Thử xem gốc có phải là", "Thử xem chuyện có bắt nguồn từ");
        return ro.split(/\s+/).length <= 20 ? ro : moi;
      }
    }
    return c;
  }).join(" ");
}

// Câu đọc lá theo vai của vị trí. Lá mẫu dùng câu viết riêng, lá khác dùng câu dẫn dạng gợi để tự xét.
function theoVai(x, vai){
  const mau = x.an ? undefined : mauLa(x.l.id)?.vai;
  if(mau){
    const i = x.nguoc ? 1 : 0;
    if(vai === "sapToi") return "Điều có thể đến gần, không phải lời đoán chắc. " + mau.huongDi[i];
    if(vai === "mongLo") return "Hãy đọc cả mong lẫn ngại. " + mau.mong[i];
    return mau[vai][i];
  }
  const k = tuKhoaChu(x), thuan = NHAN_LA[x.l.id][chieuCua(x)].tinhChat === "t";
  return {
    hienTai:`Lá này gợi tới ${k}.`,
    daQua:`Lá này gợi tới ${k}. Hãy xét xem điều đó còn ảnh hưởng không.`,
    goc:`Hãy xét xem ${k} có góp phần vào chuyện này không.`,
    canTro: thuan ? `Lá này mang ý thuận là ${k}. Hãy xét xem điều đó đang kẹt ở đâu.`
                  : `Hãy xét xem ${k} đang cản bạn thế nào.`,
    khuyen: thuan ? `Lời khuyên nghiêng về ${k}. Chọn một cách nhỏ để làm điều đó.`
                  : `Hãy bắt đầu từ việc nhận ra ${k}. Đó là điều cần để ý, không phải làm theo.`,
    huongDi:`Nếu giữ nhịp này, ${k} có thể nổi lên. Bạn vẫn đổi được hướng.`,
    sapToi:`Có thể bạn sẽ cần để ý tới ${k}. Đây là điều để chuẩn bị, không phải lời đoán.`,
    mong:`Có thể bạn đang hướng tới hoặc nghĩ nhiều về ${k}.`,
    mongLo:`${k[0].toUpperCase() + k.slice(1)} có thể vừa là điều bạn mong, vừa là điều bạn ngại.`,
    ban:`Hãy xét xem bạn có đang nhìn mình qua ${k} không.`,
    ngoai:`Quanh bạn có thể đang có ${k}.`
  }[vai];
}

// ---- Bản 3.1: Easy và Deep dựng từ cùng một bộ nhận định. ----
const O_VI_TRI = {daQua:1, hienTai:2, goc:3, canTro:4, khuyen:5, huongDi:6};   // thứ tự trong CHU_DE_LA
const HUONG_LA = {
 "major-00":["thử nhỏ mà vẫn nhìn chỗ đặt chân","chậm lại để kiểm điều chưa biết"],
 "major-13":["để điều đã hết được khép","buông từng phần điều đang níu"],
 "major-16":["tách phần còn vững khỏi phần phải dựng lại","đối mặt vết nứt khi còn nhỏ"],
 "major-17":["nuôi điều đang mong bằng việc cụ thể","tìm chỗ tiếp sức trước"],
 "wands-10":["bớt gánh trước khi cố thêm","chia gánh cho rõ"],
 "wands-13":["chủ động mà chừa chỗ cho người khác","nhóm lại niềm tin từ việc của mình"],
 "cups-05":["nhìn cả phần còn lại","đi một bước về phía đang đỡ mình"],
 "cups-12":["ngỏ lời kèm việc cụ thể","đối chiếu lời với việc"],
 "swords-08":["kiểm xem ràng buộc nào là thật","đi từng bước nhỏ và để ý lòng mình"],
 "swords-11":["hỏi trước, kết luận sau","chậm lời và kiểm nguồn"],
 "pents-04":["xem mình giữ vì cần hay vì sợ","nhìn xem mình đang giữ hay đang thả"],
 "pents-14":["dùng nền đang có cho việc dài hơi","đặt mức thế nào là đủ"]
};
const TEN_CHU = {tinhYeu:"tình yêu", congViec:"công việc", taiChinh:"tài chính", banThan:"bản thân", tongQuan:"tổng quan", sucKhoe:"sức khỏe"};
const TEN_VE = {tinhYeu:"chuyện tình cảm", congViec:"công việc", taiChinh:"chuyện tiền bạc", banThan:"chính bạn", sucKhoe:"sức khỏe"};
// Trọng tâm câu hỏi, dò theo từ khóa. Câu dẫn viết như lời nói, không nhắc lại nguyên câu hỏi.
const TRONG_TAM = [
  ["daQua", /đã qua|học được|trước đây/i, "điều đã qua", ["Về điều đã qua, mình thấy thế này.","Phần đã qua trong chuyện của bạn có thể nằm ở đây."]],
  ["canTro", /cản|chững|khó hiểu|bất an|vướng|trở ngại|bế tắc/i, "điều đang cản", ["Chỗ bạn thấy vướng, theo mình, có thể nằm ở đây.","Điều đang cản bước bạn có thể là thế này."]],
  ["huongDi", /đi đến đâu|hướng nào|đi về đâu|sẽ ra sao|tiến triển/i, "hướng chuyện đang đi", ["Còn hướng chuyện đang đi, mình thấy dáng thế này.","Về phía trước, các lá gợi một dáng thế này."]],
  ["khuyen", /nên|làm sao|làm gì|cân nhắc|cải thiện/i, "việc nên làm", ["",""]]
];
// Từ khóa nhận ra chủ đề của câu hỏi, để kiểm tra có hợp với chủ đề đã chọn không.
const TU_CHU_DE = {
  congViec:/công việc|việc làm|sếp|đồng nghiệp|lương|thăng tiến|thăng chức|lên chức|chức vụ|dự án|nghề|nghỉ việc|nhảy việc|khách hàng|ghi nhận|công ty|đi làm/gi,
  taiChinh:/tiền|tài chính|thu nhập|chi tiêu|nợ nần|tiết kiệm|đầu tư|vay mượn|khoản chi/gi,
  tinhYeu:/yêu|tình cảm|người ấy|hẹn hò|chia tay|hôn nhân|mối quan hệ|hai đứa|đối phương|crush|người thương/gi,
  banThan:/bản thân|chính mình|tự tin|cảm xúc|tâm trạng|lo lắng|kiệt sức|giá trị của mình/gi
};
// Chủ đề nhắc tới trong câu tự viết. Dùng để chọn sẵn ô Chủ đề và để hiện lời nhắc về sức khỏe, tiền bạc.
const TU_THEM = {sucKhoe:/bệnh|sức khỏe|sức khoẻ|đi khám|bác sĩ|uống thuốc|phẫu thuật|mang thai|có thai|phá thai|thử thai|thai kỳ|mang bầu|có bầu|dính bầu|trễ kinh|ung thư|đột quỵ|hôn mê|tai biến|cấp cứu|nằm viện|(^|\s)ốm(\s|[?.,]|$)|xét nghiệm|tiểu đường|nhồi máu|suy (thận|tim|gan)|chạy thận|xạ trị|h(óa|oá) trị|u não|sảy thai|vô sinh|(^|\s)hiv(\s|[?.,]|$)|siêu âm|qua khỏi|khối u|trầm cảm|nhập viện|(^|\s)(ca )?mổ(\s|[?.,]|$)|mất ngủ|đau (đầu|lưng|bụng|ngực|dạ dày)/i, taiChinh:/(^|\s)(nợ|vay)(\s|[?.,]|$)|mua nhà|(^|\s)kiện(\s|[?.,]|$)|t(òa|oà)( án|\s|[?.,]|$)|luật sư|tranh chấp|chia tài sản|thừa kế|triệu tập|quyền nuôi con|vụ án|sổ đỏ|ký giấy|hợp đồng|phạt tù|chung cư|mua đất|pháp lý/i};
// Câu gõ không dấu. Chỉ lấy cụm khó lẫn, vì "yeu", "no", "luong" đứng một mình có nhiều nghĩa.
const KHONG_DAU = q => /^[\x00-\x7F]*$/.test(q);
const TU_KHONG_DAU = {
  congViec:/\b(cong viec|viec lam|sep|dong nghiep|(tang|muc|tien) luong|thang tien|thang chuc|len chuc|du an|nghi viec|nhay viec|doi viec|khach hang|cong ty|di lam|nghe nghiep)\b/i,
  taiChinh:/\b(tien bac|kiem tien|het tien|tra tien|vay tien|tai chinh|thu nhap|chi tieu|no nan|tra no|het no|mon no|tiet kiem|dau tu|vay muon|mua nha|kien tung|ra toa|toa an|toa xu|chia tai san|thua ke|trieu tap|luat su|tranh chap|(nen|di|khoi|bi|muon) kien|kien (cong ty|nguoi|ra toa|nhau)|phap ly)\b/i,
  tinhYeu:/\b(nguoi yeu|tinh yeu|con yeu|yeu (minh|em|anh|toi)|tinh cam|nguoi ay|hen ho|chia tay|hon nhan|moi quan he|hai dua|crush|nguoi thuong)\b/i,
  banThan:/\b(ban than|chinh minh|tu tin|cam xuc|tam trang|lo lang|kiet suc)\b/i,
  sucKhoe:/\b(benh|suc khoe|di kham|bac si|uong thuoc|phau thuat|mang thai|co thai|pha thai|co bau|dinh bau|tre kinh|ung thu|dot quy|tai bien|cap cuu|nam vien|xet nghiem|tieu duong|nhoi mau|chay than|xa tri|hoa tri|say thai|vo sinh|hiv|sieu am|tram cam|nhap vien|mo ruot thua|mat ngu|dau (dau|lung|bung|nguc|da day))\b/i
};
const TRONG_TAM_KHONG_DAU = {daQua:/\b(da qua|hoc duoc|truoc day)\b/i, canTro:/\b(dang can|can tro|tro ngai|be tac|bat an)\b/i, huongDi:/\b(di den dau|huong nao|di ve dau|se ra sao|tien trien)\b/i, khuyen:/\b(nen|lam sao|lam gi|cai thien)\b/i};
const chuDeTrongCau = q => {
  if(q && KHONG_DAU(q)) return Object.keys(TU_KHONG_DAU).filter(m => TU_KHONG_DAU[m].test(q));
  const cau = (q || "").normalize("NFC").replace(/yêu (cầu|thích)|tiền (bối|đề)|lương (tâm|thiện)|(điều|sự|phụ|linh|dữ|bưu) kiện|kiện hàng|t(òa|oà) (nhà|soạn|tháp|cao ốc)/gi, "");
  return [...Object.keys(TU_CHU_DE), "sucKhoe"].filter(m => TU_CHU_DE[m] && cau.search(TU_CHU_DE[m]) >= 0 || TU_THEM[m]?.test(cau));
};
function hieuCauHoi(chuDeChon, cauHoi, moi){
  const r = {chuDe:chuDeCuaLuot(chuDeChon, cauHoi), lech:"", mo:false, rong:false, gioiHan:[], tt:null};
  const q = (cauHoi || "").trim();
  if(!q) return r;
  const tron = moi && KHONG_DAU(q);
  r.tt = TRONG_TAM.find(e => (tron ? TRONG_TAM_KHONG_DAU[e[0]] : e[1]).test(q)) || null;
  const co = moi ? chuDeTrongCau(q) : Object.keys(TU_CHU_DE).filter(m => (q.match(TU_CHU_DE[m]) || []).length);
  if(TU_CHU_DE[chuDeChon] && !co.includes(chuDeChon)){
    if(co.length === 1){ r.lech = co[0]; r.chuDe = co[0]; }
    else if(co.length > 1) r.mo = true;
  }
  r.rong = !r.tt && !co.length;
  // Chỉ nhắc khi câu hỏi thật sự hỏi lòng người khác: người ấy đứng trước, rồi mới tới nghĩ, yêu, thích.
  const nguoi = q.replace(/người yêu( cũ)?|nguoi yeu( cu)?/gi, "nguoita");
  if(moi ? tron ? /\b((anh|chi|em|co|chu|ong|ba) (ay|ta)|nguoi ay|nguoi do|sep|doi phuong|crush|nguoita)\b.{0,30}\b(nghi|cam thay|yeu|thich|con|quay lai|muon gi)\b/i.test(nguoi) : /((anh|chị|em|cô|chú|ông|bà) (ấy|ta)|người ấy|người đó|sếp|đối phương|crush|nguoita)(?=[\s,]).{0,30}(nghĩ|cảm thấy|yêu|thích|còn|quay lại|muốn gì)|tình cảm của (anh|chị|em|cô|người|đối|crush|nguoita)/i.test(nguoi)
    : /(anh|chị|em|cô|chú|ông|bà) (ấy|ta)|người ấy|người đó|sếp|đối phương|người yêu|crush/i.test(q) && /nghĩ|cảm thấy|yêu|thích|còn|quay lại|muốn gì|tình cảm của/i.test(q)) r.gioiHan.push("nguoi");
  if((tron ? /\b(khi nao|bao gio|ngay nao|bao lau)\b/i : /khi nào|bao giờ|ngày nào|bao lâu/i).test(q)) r.gioiHan.push("gio");
  if((tron ? /(^|\s)co .{0,40} khong\??$/i : /(^|\s)có .{0,40} không\??$|liệu/i).test(q) || moi && /(^|\s)(có nên|co nen)\s/i.test(q)) r.gioiHan.push("cokhong");
  return r;
}
const GHI_GIOI_HAN = {
  nguoi:[["Lá bài khó nói thay suy nghĩ của người khác, nên mình chỉ đọc phần thuộc về bạn.","Người kia nghĩ gì thì lá không đọc được. Mình nói về phần của bạn thôi.","Mình không nhìn thấy lòng người khác qua lá, chỉ thấy vài điều về phía bạn."],"Câu hỏi nhắc tới suy nghĩ hay cảm xúc của người khác. Lá không đọc được lòng người, nên trang chỉ đọc phần thuộc về người hỏi."],
  gio:[["Các lá không cho biết thời điểm, nên mình chỉ nói về hướng chuyện.","Chuyện bao giờ thì lá không trả lời. Mình nói được về hướng đi thôi.","Mình không đưa ra mốc nào, vì lá không cho biết ngày giờ."],"Câu hỏi hỏi về thời điểm. Lá không cho biết ngày giờ, nên trang không đưa mốc thời gian."],
  cokhong:[["Các lá không trả lời có hay không, nhưng cho mình vài điều đáng nghĩ.","Mình không chốt được có hay không từ mấy lá này.","Lá không gật cũng không lắc. Nó chỉ cho thấy vài điều nên để ý."],"Câu hỏi cần trả lời có hoặc không. Lá không cho câu trả lời kiểu đó, nên trang chỉ nêu điều đáng nghĩ."]
};
// Cặp lá có chi tiết tranh nối được. kind: tuongDong (giống hình), boSung (nghĩa bổ sung nhau), doiLap.
// Cùng hình không có nghĩa là cùng một câu chuyện, nên câu tương đồng luôn nói rõ điều đó.
const HINH_NOI = [
 ["cups-05",0,"major-17",0,"doiLap","Một lá nhìn chỗ nước đã đổ, một lá rót nước có chủ ý. Hai thế đứng ngược nhau.","Cả hai tranh có nước chảy ra, nhưng một bên là mất, một bên là tưới. Giống nhau ở hình, đối nhau ở nghĩa.","Tranh: ba cốc đổ ở 5 Cốc, hai bình đang rót ở Ngôi Sao."],
 ["swords-08",0,"swords-11",0,"boSung","Việc đi hỏi cho rõ có thể là một lối ra khỏi thế bí.","Một tranh bị kiếm vây, một tranh cầm kiếm trong tay. Lá sau gợi một cách để dùng ý nghĩ ra khỏi vây của lá trước.","Tranh: tám kiếm quanh người bị bịt mắt, kiếm trong hai tay người đang nhìn quanh."],
 ["swords-08",0,"swords-11",1,"boSung","Nghĩ nhiều mà chưa kiểm thì hàng rào có thể dày thêm.","Lá bị vây đi cùng lá nghĩ nhanh nói vội. Ý nghĩ chưa kiểm có thể làm thế bí chặt thêm, đây là khả năng, không phải điều chắc.","Tranh: bịt mắt ở 8 Kiếm, đầu ngoái ngược thân ở Tiểu Đồng Kiếm."],
 ["wands-10",0,"pents-04",0,"tuongDong","Cả hai lá đều có dáng ôm chặt thứ gì vào người. Đó là điểm chung của hình, chưa nói hai lá kể cùng một chuyện.","Hai tranh cùng có dáng ôm. Đây chỉ là sự giống nhau về hình. Ý nghĩa của hai lá vẫn cần đọc riêng.","Tranh: gậy ôm trước mặt ở 10 Gậy, đồng tiền ôm ngực và đạp dưới chân ở 4 Tiền."],
 ["major-00",0,"major-13",0,"boSung","Một lá bước ra, một lá khép lại. Có thể cần khép một điều trước khi mở điều khác.","Chàng Khờ nhìn tới, Cái Chết nói về đoạn đã qua. Hai lá bổ sung nhau nếu đọc theo thứ tự khép rồi mở.","Tranh: bước chân sát vực ở Chàng Khờ, vua đã ngã ở Cái Chết."],
 ["major-00",0,"major-16",0,"tuongDong","Cả hai lá đều có chuyện chỗ đứng, theo hai cách khác nhau.","Cả hai tranh có độ cao. Một người sắp bước, hai người đang rơi. Đây chỉ là sự giống nhau về hình.","Tranh: mép vực ở Chàng Khờ, hai người rơi ở Tòa Tháp."],
 ["major-16",0,"major-17",0,"boSung","Một lá nói điều đổ xuống, một lá nói điều hồi lại. Hai lá cùng đứng được trong một câu chuyện, không hứa trước kết cục.","Hai lá nằm liền nhau trong dãy Ẩn chính, số 16 và 17. Đọc là xáo trộn rồi hồi phục chỉ là một khả năng.","Số thứ tự của hai lá, và tranh: tia sét ở Tòa Tháp, nước tưới đất ở Ngôi Sao."],
 ["cups-12",1,"swords-11",0,"boSung","Lời nghe hay mà chưa rõ thì cứ nhẹ nhàng hỏi thêm.","Một lá có lời chưa đi cùng việc, một lá muốn tìm hiểu cho rõ. Lá sau gợi cách đáp lá trước, không có nghĩa lời kia sai.","Tranh: cốc chưa trao ở Hiệp Sĩ Cốc, mắt dò xét ở Tiểu Đồng Kiếm."]
];
// Cặp mà lời đọc có thứ tự. Nếu hai lá nằm ngược thứ tự trong lượt thì chỉ nói chung, không đảo ngược câu chuyện.
const THU_TU_NOI = {"major-00|major-13":"major-13", "major-16|major-17":"major-16", "swords-08|swords-11":"swords-08", "cups-12|swords-11":"cups-12"};
const NHAN_LOAI = {tuongDong:"Giống nhau về hình hoặc chủ đề", boSung:"Liên hệ về nghĩa", doiLap:"Hai hướng nghĩa trái nhau"};
const CHI_CHU_NOI = {
  tuongDong:"Giống nhau như vậy chưa chứng tỏ hai lá cùng một câu chuyện.",
  boSung:"Đây là liên hệ về nghĩa, và chỉ là một khả năng đọc.",
  doiLap:"Hai hướng này đặt cạnh nhau để cân, không lá nào thắng lá nào."
};

// Lá ngược nhiều hướng đọc. Thiếu căn cứ thì giữ nguyên sự chưa chắc, cả Easy lẫn Deep dùng chung kết quả này.
const HUONG_NGUOC = {
 "pents-04":[["buong","nới tay có chủ ý"],["hao","hao đi"],["siet","siết chặt hơn"]],
 "swords-08":[["go","đang thoáng ra"],["chenh","còn chông chênh"]],
 "wands-13":[["thutin","thiếu tự tin"],["sobi","so bì"]]
};
function chonCachDoc(x, ds, chuDe){
  const ds0 = HUONG_NGUOC[x.l.id];
  if(!x.nguoc || !ds0) return null;
  const khac = ds.filter(y => y !== x), co = (...m) => khac.filter(y => m.some(n => y.nhan.includes(n)));
  const ten = ma => ds0.find(h => h[0] === ma)[1];
  const dem = {};
  if(x.l.id === "pents-04"){
    dem.siet = co("lo","kiemsoat"); dem.hao = chuDe === "taiChinh" ? co("matmat") : []; dem.buong = co("buong","ketthuc");
  }else if(x.l.id === "swords-08"){
    const kho = khac.filter(y => y.tinhChat === "k"), thuan = khac.filter(y => y.tinhChat === "t");
    dem.chenh = kho.length >= 2 || (khac.length === 1 && kho.length === 1) ? kho : []; dem.go = thuan.length && !kho.length ? thuan : [];
  }else{
    dem.sobi = co("xungdot","tachroi"); dem.thutin = co("lo","matmat","nghi");
  }
  const co2 = Object.entries(dem).filter(e => e[1].length >= 2);
  const moHet = ds0.map(h => h[1]).join(", ");
  const moCau = ds0.map(h => h[1]).join(", hoặc ");
  if(co2.length !== 1) return {cacHuong:ds0.map(h => h[1]), ma:"chua", canCu:"Các lá đi cùng chưa cho một hướng rõ.",
    de:`${goiLa(x)} có thể là ${moCau}. Lượt này chưa cho mình thấy hướng nào, nên mình để ngỏ.`,
    sau:`${goiLa(x)} có các hướng đọc: ${moHet}. Các lá đi cùng chưa đủ căn cứ để chọn một, nên trang giữ nguyên cả các khả năng.`};
  const [ma, la] = co2[0], t = ten(ma);
  return {cacHuong:ds0.map(h => h[1]), huong:t, ma, canCu:`Dựa vào nhãn nghĩa của ${la.slice(0,3).map(goiLa).join(", ")}, chỉ là nghiêng nhẹ.`,
    de:`${goiLa(x)} có thể là ${moCau}. Nếu phải đoán, mình hơi nghiêng về ${t}, nhưng mình chưa chắc.`,
    sau:`${goiLa(x)} có các hướng đọc: ${moHet}. ${hoa(la.slice(0,2).map(goiLa).join(" và "))}${la.length > 2 ? " cùng vài lá khác" : ""} nghiêng nhẹ về ${t}. Đây mới là nghiêng nhẹ, các hướng còn lại vẫn mở.`};
}

const hoa = s => s[0].toUpperCase() + s.slice(1);
const thuong = s => s[0].toLowerCase() + s.slice(1);
const mucChuDe = x => (x.an || typeof CHU_DE_LA === "undefined" ? undefined : CHU_DE_LA[x.l.id]?.[x.nguoc ? "n" : "x"][x.chuDe]);
const keLa = (x, k) => doiKhung(x.an || typeof KE === "undefined" ? undefined : KE[x.l.id]?.[x.nguoc ? "n" : "x"][x.chuDe]?.[k]);

const theoViTri = x => doiKhung(cauViTri(x));
function cauViTri(x){
  const m = mucChuDe(x), v = x.vai;
  if(m){
    if(O_VI_TRI[v]) return m[O_VI_TRI[v]];
    if(v === "sapToi") return `Có thể bạn sẽ cần để ý tới ${m[0]}. Đây là việc để chuẩn bị, không phải lời đoán.`;
    if(v === "mongLo") return `Hãy xét ${m[0]}. Bạn có thể vừa mong vừa ngại điều đó.`;
  }
  return theoVai(x, v);
}

function chuDeCuaLuot(chuDe, cauHoi){
  if(chuDe !== "tongQuan" || typeof CAU_HOI === "undefined") return chuDe;
  return Object.keys(CAU_HOI).find(m => CAU_HOI[m].ds.some(c => c[0] === cauHoi)) || chuDe;
}

const VAI_NOI = {hienTai:"nói về lúc này", daQua:"nói về điều đã qua", goc:"nói về phần nằm bên dưới", canTro:"nói về điều đang cản",
  khuyen:"là chỗ lấy lời khuyên", huongDi:"nói về hướng có thể đi, chưa phải kết quả", sapToi:"nói về điều có thể tới gần",
  mong:"nói về điều bạn hướng tới", mongLo:"nói về điều vừa mong vừa ngại", ban:"nói về cách bạn nhìn mình", ngoai:"nói về điều quanh bạn"};
const GIONG = {t:"nhẹ", k:"nặng", h:"có hai mặt"};

function tongHop(kieu, la, chuDeChon = "tongQuan", cauHoi = "", truoc = [], banChu = BAN_CHU){
  const moi = banChu >= 3 && typeof EASY_Y !== "undefined";   // lá hôm nay lưu từ bản chữ cũ thì vẫn kể theo lời cũ
  const viTri = KIEU[kieu].viTri, vaiDs = VAI[kieu];
  const hc = hieuCauHoi(chuDeChon, cauHoi, moi), chuDe = hc.chuDe;
  const hat = la.reduce((s,d) => s + d.id.length + (d.nguoc ? 3 : 0), chuDe.length);
  const ck = (ds, off = 0) => ds[(hat * (off + 1) + off * 7) % ds.length];
  const ds = la.map((d,i) => {
    const l = BAI.find(b => b.id === d.id), nguoc = !!d.nguoc, c = nguoc ? "nguoc" : "xuoi";
    const x = {l, nguoc, i, chuDe, vai:vaiDs[i], vi:viTri[i].ten, ...NHAN_LA[l.id][c]};
    x.nhanNoi = banChu >= 3 && typeof nhanDung !== "undefined" ? nhanDung(x) : x.nhan;
    const mau = mauLa(l.id)?.[nguoc ? "n" : "x"];
    x.y = mucChuDe(x)?.[0] || tuKhoaChu(x);
    x.huong = HUONG_LA[l.id]?.[nguoc ? 1 : 0] || (typeof HUONG_THEM === "undefined" ? undefined : HUONG_THEM[l.id]?.[nguoc ? 1 : 0]) || tuKhoaChu(x);
    x.viec = mucChuDe(x)?.[5] || mau?.viec || l.viec[c];
    // Câu hỏi và câu chốt theo chủ đề. Lá chưa có thì chỉ giữ câu chung khi không lạc chủ đề.
    const kl = typeof KET_LA === "undefined" ? undefined : KET_LA[l.id]?.[nguoc ? "n" : "x"][chuDe];
    // Câu chung của lá không viết theo chủ đề, nên chỉ dùng khi chủ đề không đòi hỏi riêng.
    const chungDuoc = ["tongQuan","sucKhoe","banThan"].includes(chuDe);
    x.hoi = kl?.[0] || (chungDuoc ? hopChuDe(mau?.hoi || l.hoi, chuDe) : "");
    x.loaiChot = kl?.[1] || ""; x.chot = kl?.[2] || "";
    x.viecKet = mucChuDe(x)?.[5] || (chungDuoc || x.vai === "khuyen" ? hopChuDe(x.viec, chuDe) : "");
    if(moi) x.viec = x.viecKet = viecMoi(x);
    return x;
  });
  const n = ds.length, tim = vai => ds.find(x => x.vai === vai);
  const nay = tim("hienTai"), chon = tim("khuyen") || ds[n-1];
  const oVi = x => `${goiLa(x)} ở ô ${x.vi.toLowerCase()}`;
  const cach = {}; ds.forEach(x => { const c = chonCachDoc(x, ds, chuDe); if(c) cach[x.i] = c; });
  const cachList = Object.values(cach);

  // Trọng tâm câu hỏi.
  const tt = hc.tt;
  let dap = null;
  if(tt){
    const vai = tt[0], x = vai === "khuyen" ? chon : tim(vai) || (vai === "huongDi" && n > 1 ? ds[n-1] : nay);
    const cau = mucChuDe(x)?.[O_VI_TRI[vai]] || theoVai(x, vai);
    if(!(x === nay && vai !== "daQua" && cau === theoViTri(nay))) dap = {ten:tt[2], moDs:tt[3], x, cau, vai};
  }
  // Ghi chú về câu hỏi: dùng chung cho Easy và Deep.
  const ghi = [];
  if(hc.lech) ghi.push({
    ma:"lech", de:[`Câu hỏi của bạn nghiêng về ${TEN_VE[hc.lech]}, nên mình đọc các lá theo hướng đó.`, `Điều bạn muốn hỏi nghiêng về ${TEN_VE[hc.lech]}, nên mình nhìn các lá theo hướng ấy.`, `Mình thấy câu hỏi nghiêng về ${TEN_VE[hc.lech]}, và sẽ đọc theo đó.`],
    sau:`Chủ đề bạn chọn là ${TEN_CHU[chuDeChon]}, còn câu hỏi nói về ${TEN_CHU[hc.lech]}. Trang đọc theo ${TEN_CHU[hc.lech]}, vì câu hỏi cụ thể hơn chủ đề.`});
  else if(hc.mo) ghi.push({
    ma:"mo", de:["Câu hỏi của bạn chạm tới vài chuyện cùng lúc, nên mình đọc theo chủ đề bạn đã chọn.","Bạn đang hỏi về hơn một chuyện. Mình giữ chủ đề bạn đã chọn."],
    sau:`Câu hỏi nhắc tới nhiều chủ đề, không riêng ${TEN_CHU[chuDeChon]}. Trang giữ chủ đề bạn chọn và không tự đoán chủ đề khác.`});
  hc.gioiHan.forEach(g => ghi.push({ma:g, de:GHI_GIOI_HAN[g][0], sau:GHI_GIOI_HAN[g][1]}));
  if(hc.rong) ghi.push({
    ma:"rong", de:["Câu hỏi của bạn khá rộng, nên mình đọc theo bức tranh chung của các lá.","Mình chưa chắc bạn muốn biết nhất điều gì, nên đọc bức tranh chung.","Câu hỏi còn mở, nên mình không tự chọn thay bạn một trọng tâm."],
    sau:"Trang chưa nhận ra trọng tâm của câu hỏi, nên không đoán. Lượt này được đọc theo chủ đề đã chọn và vị trí các lá."});

  // Mối nối giữa các lá.
  const noi = [];
  const cap2 = (x, y) => [x.i, y.i].sort().join();
  const them = (kind, de, sau, canCu, daCoLoiRao, yeu, cap, doi) => { if(!noi.some(m => m.de === de)) noi.push({kind, de, sau, cap, doi, yeu: !!yeu, canCu: yeu ? canCu : daCoLoiRao ? canCu : `${CHI_CHU_NOI[kind]} ${canCu}`}); };
  HINH_NOI.concat(typeof HINH_THEM === "undefined" ? [] : HINH_THEM).forEach(([a,an,b,bn,kind,de,sau,canCu]) => {
    const x = ds.find(d => d.l.id === a && +d.nguoc === an), y = ds.find(d => d.l.id === b && +d.nguoc === bn);
    if(!x || !y) return;
    const truoc = THU_TU_NOI[a + "|" + b];
    if(truoc && (truoc === a ? x.i > y.i : y.i > x.i)){
      them(kind, `${goiLa(x)} và ${goiLa(y)} nói về hai mặt gần nhau của một chủ đề. Thứ tự các ô không cho biết lá nào dẫn tới lá nào.`,
        `${goiLa(x)} và ${goiLa(y)} có liên hệ về nghĩa. Thứ tự ô ở đây ngược với thứ tự kể của hai lá, nên trang không dựng thành chuỗi.`, canCu, false, false, cap2(x, y));
    }else them(kind, de, `${goiLa(x)} và ${goiLa(y)}. ${sau}`, canCu, kind === "tuongDong", false, cap2(x, y), [x.i, y.i]);
  });
  CAP_LA.forEach(([a,b,loai,loi]) => {
    const x = ds.find(d => d.l.id === a && !d.nguoc), y = ds.find(d => d.l.id === b && !d.nguoc);
    if(x && y && !noi.some(m => m.cap === cap2(x, y))) them(loai === "cung" ? "boSung" : "doiLap", loi, `${x.l.ten} và ${y.l.ten}. ${loi}`, `Từ khóa: ${tuKhoaChu(x)}. Từ khóa: ${tuKhoaChu(y)}.`, false, false, cap2(x, y), [x.i, y.i]);
  });
  (SO_CAP[kieu] || []).forEach(([i,j]) => {
    const a = ds[i], b = ds[j];
    const cap = NGUOC_HUONG.flatMap(([p,q]) => [[p,q],[q,p]]).find(([p,q]) => a.nhanNoi.includes(p) && b.nhanNoi.includes(q));
    if(cap && !noi.some(m => m.cap === cap2(a, b))) them("doiLap", `${goiLa(a)} kéo về phía ${CHU_DE_NHAN[cap[0]]}. ${goiLa(b)} kéo về phía ${CHU_DE_NHAN[cap[1]]}. ` + ck(["Bạn chưa cần chọn bên nào.","Mình để hai hướng cạnh nhau, chưa phân thắng thua.","Cả hai đều đáng nghe.","Hai điều này có lẽ cần được cân."], 8),
      `Ô ${a.vi.toLowerCase()} nghiêng về ${CHU_DE_NHAN[cap[0]]}. Ô ${b.vi.toLowerCase()} nghiêng về ${CHU_DE_NHAN[cap[1]]}.`,
      `${oVi(a)}. ${oVi(b)}. Nhãn nghĩa do trang đặt.`, false, false, cap2(a, b)), Object.assign(noi[noi.length - 1], {nhan:true, keo:[[a.i, CHU_DE_NHAN[cap[0]]], [b.i, CHU_DE_NHAN[cap[1]]]]});
  });
  Object.keys(CHU_DE_NHAN).map(m => [m, ds.filter(x => x.nhanNoi.includes(m))]).filter(e => e[1].length > 1)
    .sort((a,b) => b[1].length - a[1].length).slice(0, n > 5 ? 2 : 1).forEach(([m,nhom]) => {
            them("tuongDong", nhom.length === 2 ? `${goiLa(nhom[0])} và ${goiLa(nhom[1])} cùng chạm chuyện ${CHU_DE_NHAN[m]}.` : `Chuyện ${CHU_DE_NHAN[m]} xuất hiện ở ${["","","hai","ba","bốn","năm"][nhom.length] || nhom.length} lá, mỗi lá theo một cách.`,
        `Chủ đề ${CHU_DE_NHAN[m]} lặp ở ${nhom.length} ô. Đáng chú ý là ${nhom.slice(0,2).map(goiLa).join(" và ")}. Mỗi ô cho nó một vai riêng.`,
        "Trang gắn nhãn chủ đề cho từng lá. Trùng nhãn chưa đủ để gọi là mối nối về nghĩa.", false, true);
    });
  const moiNoi = noi.filter(m => !m.yeu).slice(0, n > 5 ? 4 : 2), noiYeu = noi.filter(m => m.yeu).slice(0, 1);
  const khongNoi = n > 1 && !moiNoi.length;

  // Diễn biến chỉ theo thứ tự các ô, không nói lá này sinh ra lá kia. Giọng nặng hay nhẹ là tính chất của lá, không phải kết quả.
  const dong = ({ba:["daQua","hienTai","huongDi"], nam:["goc","hienTai","huongDi"], celtic:["daQua","hienTai","sapToi"]}[kieu] || []).map(tim);
  let dien = null;
  if(dong.length){
    const a = dong[0].tinhChat, b = dong[dong.length - 1].tinhChat, giua = dong.slice(1,-1).some(x => x.tinhChat === "k");
    const e = giua && a !== "k" && b !== "k" ? ["Lá ở đầu và lá ở cuối khá nhẹ, còn lá ở giữa nặng hơn. Chỗ giữa là chỗ bạn có thể để ý kỹ.","Ô đầu và ô cuối không thuộc nhóm nặng, ô giữa thuộc nhóm nặng."]
      : b === "h" ? ["Lá phía trước có hai mặt, nên mình để ngỏ việc nó nghiêng về phía nào.","Ô cuối mang tính hai mặt."]
      : a === "k" && b === "t" ? ["Lá đầu mang giọng nặng, lá cuối nhẹ hơn. Đó là cách các lá nằm cạnh nhau, chưa phải lời hứa chuyện sẽ nhẹ đi.","Ô đầu thuộc nhóm nặng, ô cuối thuộc nhóm nhẹ."]
      : a === "t" && b === "k" ? ["Lá đầu nhẹ, lá phía trước nặng hơn. Mình xem đó là điều để chuẩn bị, không phải điều chắc sẽ tới.","Ô đầu thuộc nhóm nhẹ, ô cuối thuộc nhóm nặng."]
      : b === "k" ? ["Lá phía trước mang giọng nặng. Mình xem đó là điều để chuẩn bị, không phải điều chắc sẽ tới.",a === "k" ? "Cả ô đầu và ô cuối thuộc nhóm nặng." : "Ô đầu có hai mặt, ô cuối thuộc nhóm nặng."]
      : ["Giọng chung của các lá khá nhẹ, nhưng nhẹ không có nghĩa là mọi việc sẽ êm.","Cả ô đầu và ô cuối thuộc nhóm nhẹ hoặc hai mặt."];
    dien = {loai: giua && a !== "k" && b !== "k" ? "giua" : b === "h" ? "h" : a === "k" && b === "t" ? "nhe-dan" : b === "k" ? "k" : "", cau:e[0], nhin:e[1], sau:"Đây là cách trang xếp loại từng lá, không phải kết luận về tương lai."};
  }
  const soNguoc = ds.filter(x => x.nguoc).length;
  const nhieuNguoc = n >= 3 && soNguoc * 2 >= n;
  const cauNguoc = ck(["Nhiều lá ở đây nằm ngược. Ngược không có nghĩa là xấu, mình đọc từng lá theo nghĩa riêng của nó.","Có khá nhiều lá nằm ngược. Mình không xem đó là điềm xấu, chỉ là mỗi lá có một cách đọc riêng."], 3);

  // ----- Easy: kể trong js/ke-chuyen.js, dùng đúng các nhận định ở trên. -----
  const {easy, dung, ket, mach} = (moi ? keMoi : keEasy)({tenVe:TEN_VE[hc.lech], chuDe, ds, n, nay, chon, dap, ghi, moiNoi, cach, nhieuNguoc, hat, truoc, tim, theoViTri, keLa, goiLa, dong, dienLoai:dien?.loai || ""});

  // ----- Deep: cùng nhận định, thêm căn cứ, cách đọc khác và giới hạn. -----
  const deep = [], muc = (h, p) => { p = p.filter(Boolean); if(p.length) deep.push({h, p}); };
  const sauCua = x => (typeof SAU_LA === "undefined" ? undefined : SAU_LA[x.l.id]);
  const k = x => x.nguoc ? 1 : 0;
  if(cauHoi || ghi.length) muc("Về câu hỏi và chủ đề", [
    cauHoi && tt ? {t:`Trọng tâm câu hỏi được nhận là ${tt[2]}, theo vài từ khóa. Trang không hiểu hết cả câu.`} : null,
    ...ghi.map(g => ({t:g.sau}))]);
  if(dong.length) muc("Mạch của lượt trải", [
    ...dong.map(x => ({t:`${hoa(x.vi.toLowerCase())}: ${goiLa(x)}`, dong:[
      ["Vai trò của ô", `Ô này ${VAI_NOI[x.vai] || x.vi.toLowerCase()}.`],
      ["Tính chất của lá", `Trang xếp lá này vào nhóm ${GIONG[x.tinhChat] || "hai mặt"}.${x.nguoc ? " Lá nằm ngược, nên đọc theo hướng riêng của nó, không mặc định là xấu." : ""}`],
      ["Ý trong lượt này", x.y + "."]]})),
    {t:"Diễn biến chung", dong:[["Điều nhìn thấy", dien.nhin], ["Căn cứ", dien.sau], ["Lưu ý", "Thứ tự ô chỉ cho biết vị trí, không có nghĩa lá này sinh ra lá kia."]]}]);
  if(n > 1) muc("Các lá nói gì với nhau", moiNoi.length
    ? [...moiNoi.map(m => ({t:`${NHAN_LOAI[m.kind]}. ${m.sau}`, cc:m.canCu})), ...noiYeu.map(m => ({t:`Trùng chủ đề. ${m.sau}`, cc:m.canCu}))]
    : [{t:["giang","chung","ho","chuyen"].includes(mach.loai) ? "Không có mối nối viết riêng cho cặp lá nào ở đây. Điều nêu ở Thông điệp xuyên suốt dựa trên nét do TAROTÉ gán." : "Không có mối nối đủ căn cứ. Mỗi lá phản ánh một khía cạnh riêng, và trang không ép chúng thành một chuỗi nhân quả."}, ...noiYeu.map(m => ({t:`Trùng chủ đề. ${m.sau}`, cc:m.canCu}))]);
  if(cachList.length) muc("Lá còn nhiều hướng đọc", ds.filter(x => cach[x.i]).map(x => ({t:goiLa(x), dong:[["Các hướng đọc", cach[x.i].sau], ["Giới hạn", GIOI_HAN[x.l.id][k(x)]]]})));
  muc("Giới hạn của cách đọc này", [{t:"Nguồn Waite, cách đọc hiện đại và cách TAROTÉ đọc của từng lá nằm ở từng ô, ngay phía trên."},
    {t:"Đây là một cách đọc trong nhiều cách. Trang chỉ biết lá, ô và chủ đề bạn chọn, không biết hoàn cảnh thật của bạn."},
    {t:"Lá thuận không đồng nghĩa với kết quả tốt, lá ngược không đồng nghĩa với kết quả xấu. Trang không đưa kết luận chắc chắn về tương lai."}]);
  muc("Thông điệp xuyên suốt", mach.cau.map((t, i) => ({t, cc:i === mach.cau.length - 1 ? mach.canCu.join(" ") : ""})));
  muc("Điều có thể làm", [{t:chon.viec, cc:`Lấy từ ${oVi(chon)}.`},
    chon.hoi ? {t:chon.hoi, cc:"Câu để ngẫm, đi cùng lá đó."} : null]);

  const tom = mach.tom ? [`Trọng tâm: ${mach.tom}.`] : [];

  return {phienBan:3, ban:"D2", banChu, khungGon:true, dung, ket, mach, chuDe, tom, tomLa:ds.map(x => [x.vi, goiLa(x), cach[x.i]?.ma === "chua" ? "còn nhiều hướng đọc" : moi ? EASY_Y[x.l.id][x.nguoc ? "n" : "x"] : x.y]), viecTom:chon.viec, easy, deep, truyen:easy, noi:moiNoi.map(m => m.kind), cach,
    cauHoi:{lech:hc.lech, mo:hc.mo, rong:hc.rong, gioiHan:hc.gioiHan, tt:tt ? tt[0] : ""},
    chung:[], lienKet:[], mauThuan:[], canCu:{}, goiY:[`Lấy gợi ý từ ${oVi(chon)}.`, chon.viec, chon.hoi].filter(Boolean)};
}

;
// js/hai-che-do.js
// Hiển thị hai chế độ đọc. Cả hai dùng chung một lượt rút và một bản phân tích (luot.tongHop).
const KHOA_CHE_DO = "tarot.cheDo";
const layCheDo = () => { try{ return localStorage.getItem(KHOA_CHE_DO) === "sau" ? "sau" : "de"; }catch{ return "de"; } };

function nutCheDo(hop, lienDoan){
  const khung = the("div", "chon-che-do"), ghi = the("p", "phu");
  const hang = the("div", "hang giua-hang");
  const dat = ma => {
    hop.classList.toggle("che-do-sau", ma === "sau");
    hop.classList.toggle("che-do-de", ma === "de");
    hang.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ma === ma));
    ghi.textContent = ma === "de" ? lienDoan ? "Lời đời thường, dành cho người mới." : "Lời đời thường, có ví dụ. Dành cho người mới." : "Biểu tượng, truyền thống và căn cứ của từng kết luận.";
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

// Ví dụ của lá lấy từ chuyện nào. Khác chủ đề người xem hỏi thì nói rõ, để không ai tưởng trang đọc lạc.
const VI_DU_VE = {
  congViec:"major-01 major-01! major-03 major-04 major-05 major-07 major-07! major-13 major-16 major-19 major-19! major-21! wands-02! wands-03 wands-03! wands-04 wands-05 wands-06 wands-09 wands-10 wands-10! wands-14 wands-14! cups-01 cups-02 cups-08 cups-08! swords-01 swords-04! swords-06 swords-06! swords-07 swords-08 swords-10 swords-11 swords-12 swords-12! swords-14 pents-01 pents-02 pents-03 pents-03! pents-04 pents-06 pents-08 pents-08! pents-12!".split(" "),
  taiChinh:"major-15 major-15! cups-09! pents-01! pents-05 pents-05! pents-07 pents-07! pents-09 pents-09! pents-10! pents-14 pents-14!".split(" "),
  tinhYeu:"major-06 major-06! cups-02!".split(" ")
};
const nhanViDu = (id, nguoc, chuDe) => {
  const ve = chuDe !== "tongQuan" && Object.keys(VI_DU_VE).find(m => VI_DU_VE[m].includes(id + (nguoc ? "!" : "")));
  return "Ví dụ để hình dung" + (ve && ve !== chuDe ? ", lấy từ " + {congViec:"chuyện công việc", taiChinh:"chuyện tiền bạc", tinhYeu:"chuyện tình cảm"}[ve] : "");
};

const GHI_CHU_DA_HIEN = new WeakMap();   // ghi chú chung chỉ hiện một lần trong mỗi lượt
// Thêm phần riêng của từng chế độ vào ô giải nghĩa của một lá.
// Lời Easy viết liền đoạn, chỉ dùng cho lượt từ bản chữ 3. Lượt cũ trả về undefined và đi theo cách bày lúc lưu.
function loiLien(d, t){
  if(!(t?.banChu >= 3) || typeof EASY_MOI === "undefined") return undefined;
  const ds = EASY_MOI[d.id]?.[d.nguoc ? "n" : "x"];
  return ds && Object.fromEntries(EASY_THU_TU.map((ten, j) => [ten, ds[j]]));
}
// Đoạn chuyện của người hỏi: câu theo ô rồi tới chủ đề. Ở ô lời khuyên, đoạn Tổng quan đã là lời khuyên nên không nói thêm câu nữa.
const doanChuyen = (lien, vai, chuDe) => vai === "khuyen" && chuDe === "tongQuan" ? lien[chuDe] : lien[vai] + " " + lien[chuDe];

// Điều các lá chưa nói được, gom một chỗ ở cuối lượt thay vì nhắc ở từng lá.
function veChuaNoi(chung, la, t){
  const ds = la.map(d => [BAI.find(b => b.id === d.id).ten + (d.nguoc ? " ngược" : ""), loiLien(d, t)?.gh]);
  if(ds.some(([, gh]) => !gh)) return;
  const de = the("div", "chi-de chua-noi"), n = ds.length;
  de.append(the("h3", "", "Mấy điều lá chưa trả lời được"));
  // Dấu ~ là điều lá không hề báo, như bệnh hay tai họa. Loại này nói thành câu trọn để không ai hiểu nhầm.
  const khong = ds.filter(x => x[1][0] === "~"), ngo = ds.filter(x => x[1][0] !== "~"), goi = ten => n === 1 ? "Lá này" : ten;
  if(khong.length) de.append(the("p", "", khong.map(([ten, gh]) => goi(ten) + " " + gh.slice(1) + ".").join(" ")));
  if(ngo.length > 3){
    const ul = the("ul");
    ul.append(...ngo.map(([ten, gh]) => { const li = the("li"); li.append(the("b", "", ten + ": "), gh + "."); return li; }));
    de.append(the("p", "", "Còn những điều này thì lá không cho biết."), ul);
  }else if(n > 1 && ngo.length === n) de.append(the("p", "", `${["Hai", "Ba"][n - 2]} lá này không nói được ${ngo.slice(0, -1).map(x => x[1]).join(", hoặc ")}. Lá cũng không cho biết ${ngo[n - 1][1]}.`));
  else if(ngo.length) de.append(the("p", "", ngo.map(([ten, gh]) => `${goi(ten)} không cho biết ${gh}.`).join(" ")));
  chung.append(de);
}

function themHaiCheDo(muc, d, i, kieu, chuDe, t){
  const l = BAI.find(b => b.id === d.id), chieu = d.nguoc ? "nguoc" : "xuoi", k = d.nguoc ? 1 : 0;
  // Lượt lưu trước D2 không dùng nội dung lá mới, để hiện như lúc lưu.
  KHUNG.bat = t?.ban === "D2"; KHUNG.gon = !!t?.khungGon; queueMicrotask(() => KHUNG.bat = KHUNG.gon = true);
  const an = typeof MOI_THE !== "undefined" && MOI_THE.has(l.id) && t?.ban !== "D2";
  const mau = an ? undefined : MAU_LA[l.id], c = mau?.[d.nguoc ? "n" : "x"], S = an ? undefined : SAU_LA[l.id];
  const d13 = ["D1.3","D2"].includes(t?.ban), haiTang = d13 || t?.ban === "D1.2";
  const x = {l, nguoc:d.nguoc, vai:VAI[kieu][i], chuDe, an};
  const cach = t?.cach?.[i], banChu = t?.banChu || 0;
  if(c && S){
    muc.querySelector(".y-cu")?.remove();   // câu chủ đề cũ chồng nghĩa với câu mới
    if(TU_KHOA_V31[l.id] && d.nguoc) muc.querySelector(".tu-khoa").textContent = TU_KHOA_V31[l.id];
  }
  const loi = d13 && !an ? LOI_LA[l.id]?.[d.nguoc ? "n" : "x"] : "";
  const lien = an ? undefined : loiLien(d, t), dau = lien ? the("div", "chi-sau") : muc;
  if(lien){ muc.querySelector(".tu-khoa")?.classList.add("chi-sau"); muc.append(dau); }
  if(loi) dau.append(dongNhan("", "Lá nói", loi));
  dau.append(dongNhan("", loi ? "Với bạn, ở ô này" : "Ở ô này", haiTang ? cauTaiO(x, d13) : theoViTri(x)));

  const de = the("div", "chi-de"), sau = the("div", "chi-sau");
  const moi = ["D1","D1.1"].includes(t?.ban);   // lượt lưu trước D1 giữ cách bày cũ
  // Từ D1.1, câu hỏi ở mỗi ô đi theo chủ đề. Lượt cũ giữ câu cũ.
  const kl = an || typeof KET_LA === "undefined" ? undefined : KET_LA[l.id]?.[d.nguoc ? "n" : "x"][chuDe];
  const hoiCuaO = goc => !["D1.1","D1.2","D1.3","D2"].includes(t?.ban) ? goc : kl?.[0] || (["tongQuan","sucKhoe","banThan"].includes(chuDe) ? hopChuDe(goc, chuDe) : "");
  const daGhi = (moi || haiTang) ? (GHI_CHU_DA_HIEN.get(t) || GHI_CHU_DA_HIEN.set(t, {}).get(t)) : {};
  if(i === 0) daGhi.nguoc = daGhi.lon = daGhi.viDu = null;
  const lanDau = ma => { if(!moi && !haiTang) return true; if(daGhi[ma] != null && daGhi[ma] !== i) return false; daGhi[ma] = i; return true; };
  if(d.nguoc && lanDau("nguoc")) de.append(the("p", "phu", "Lá ngược là lá quay đầu xuống. Nó không có nghĩa là xấu."));
  if(lien) de.append(the("p", "loi-lien", lien.mo), the("p", "loi-lien", doanChuyen(lien, VAI[kieu][i], chuDe)));
  if(!lien && l.arcana === "major" && lanDau("lon")) de.append(the("p", "phu", "Ẩn chính là 22 lá nói về các chủ đề lớn."));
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
    if(cach && !(lien && cach.ma === "chua")) de.append(the("p", "", cach.de));   // lời mới đã để ngỏ các hướng
    if(!lien) de.append(dongNhan("phu", banChu >= 2 ? nhanViDu(l.id, d.nguoc, chuDe) : "Ví dụ để hình dung", c.vd.replace(/^Ví dụ: /, "")), dongNhan("phu", "Chưa nói được", GIOI_HAN[l.id][k]));
   }else if(!moi){
    de.append(the("p", "", c.de));
    if(cach) de.append(the("p", "", cach.de));
    de.append(dongNhan("phu", "Ví dụ để dễ hình dung, không phải chuyện của bạn", c.vd.replace(/^Ví dụ: /, "")),
      dongNhan("phu", "Điều lá này chưa nói được", GIOI_HAN[l.id][k]),
      dongNhan("", "Tự hỏi", c.hoi));
   }

    const nhom = (ten, ...con) => sau.append(the("h4", "", ten), ...con.filter(Boolean));
    // Lượt mới gộp nguồn vào ngay chi tiết trong tranh. Lượt lưu trước đó giữ cách bày cũ.
    const gon = !!t?.tomLa, chiXacNhan = h => /^Waite:? tả (đúng|cả hai)/.test(h[1] || "") || banChu >= 2 && /^Waite:? tả (vầng sáng|cờ đỏ|quả cầu|mây|mưa)$/.test(h[1] || "");
    const thay = the("ul");
    thay.append(...S.hinh.map(h => the("li", "", h[0] + "." + (gon && chiXacNhan(h) ? " Waite cũng tả chi tiết này." : ""))));
    const coSo = the("ul");
    S.hinh.filter(h => h[1] && !(gon && chiXacNhan(h))).forEach(h => coSo.append(the("li", "", /^Waite/.test(h[1])
      ? "Waite (1910): " + h[1].replace(/^Waite:?\s*/, "") + "."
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
  if(banChu < BAN_CHU){   // lượt lưu trước lần sửa chữ
    const duyet = document.createTreeWalker(muc, NodeFilter.SHOW_TEXT);
    while(duyet.nextNode()){ const n = duyet.currentNode, cu = traChuCu(n.data, banChu); if(cu !== n.data) n.data = cu; }
  }
}

function veThongDiep(chung, t){
  const doan = cau => the("p", "", cau);
  const de = the("div", "chi-de"), sau = the("div", "chi-sau");
  if(t.phienBan === 3){
    de.append(...t.easy.map(doan));
    for(const {h, p} of t.deep){
      sau.append(the("h3", "", t.banChu >= 2 && h === "Thông điệp xuyên suốt" ? "Ý chính rút ra" : h), ...p.map(({t:cau, cc, dong}) => {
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

;
// js/trai-bai.js
// Trang trải bài: xáo, rút, lưu và hiện lại kết quả.
const CHU_DE = {tongQuan:"Tổng quan", tinhYeu:"Tình yêu", congViec:"Công việc", taiChinh:"Tài chính", sucKhoe:"Sức khỏe", banThan:"Phát triển bản thân"};
const LUU_Y = {sucKhoe:"Lá bài không chẩn đoán bệnh. Thấy bất thường thì đi khám.",
  taiChinh:"Đừng quyết khoản lớn hay việc pháp lý chỉ dựa vào lá bài. Hãy hỏi người có chuyên môn."};

// Câu hỏi nói tới tự hại hay bạo lực thì không đưa vào lá bài, mà chỉ chỗ có người giúp.
// Chỉ dùng số khẩn cấp chung 111, 113, 115 (chủ trang chọn ngày 24/12/2026).
// Mẫu có dấu ~ ở cuối chỉ dò trong câu có dấu, vì bỏ dấu thì "tự tử" lẫn với "từ từ", "tự vẫn" lẫn với "tư vấn".
// Chữ được đưa về một cách viết trước khi dò: "k", "ko" thành "không", "ck" thành "chồng", "doạ" thành "dọa".
const VIET_TAT = {k:"không", ko:"không", kh:"không", hok:"không", hông:"không", hong:"không", hem:"không", khong:"không", chẳng:"không", chả:"không", chang:"không", đừng:"không", mún:"muốn", mun:"muốn", nx:"nữa", đc:"được", dc:"được", e:"em", a:"anh", t:"tôi", tui:"tôi", toi:"tôi", tớ:"tôi", tao:"tôi", mk:"mình", mik:"mình", minh:"mình", ck:"chồng", vk:"vợ", ny:"người yêu", nyc:"người yêu cũ", bt:"bạn trai", bme:"bố mẹ", bm:"bố mẹ"};
const gonCau = q => { const tron = KHONG_DAU(q); return " " + q.toLowerCase().replace(/doạ/g, "dọa").replace(/khoá/g, "khóa").replace(/chết (tâm|lặng|mê|đứng)(?=[\s,.?!]|$)/g, "").replace(/như ung thư/g, "").replace(/cung (hoàng đạo |là )*ung thư/g, "cung").replace(/[^\p{L}\p{N}\s]/gu, " , ").split(/\s+/).map(c => { const v = co(VIET_TAT, c) ? VIET_TAT[c] : c; return tron ? boDau(v) : v; }).filter(Boolean).join(" ") + " "; };
const TOI = "(mình|em|tôi|con|cháu|anh|chị)", NGUOI_GAN = "(chồng|vợ|người yêu|bạn trai|bạn gái|bạn cùng lớp|bố|mẹ|ba|má|cha|bố mẹ|dượng|chú|bác|cậu|ông|anh rể|anh ấy|anh ta|cô ấy|cô ta|chị ấy|người ấy|hắn|nó|anh trai|sếp|thầy|người ta|hàng xóm)";
const DANH = "(đánh|đập|tát|đấm|bóp cổ)", KHONG_DANH = "(?! (giá|thức|lừa|đổi|rơi|mất|cắp|dấu|đồng|bại|trượt|rớt|tráo|ghen|bài|lô|cờ|cầu|tiếng|trống))";
const HET_CAU = "( (nữa|quá|lắm|ghê|thật|luôn|tiếp|thêm|trên đời|trên đời này|làm gì|làm chi|rồi|mà|vì|đâu|chút nào|,)|\\s*$)";
const MAU_NGUY = {
  tuHai:["tự (sát|hại|thiêu)", "tự cắt (tay|cổ|da|người|mình|bản thân)", "tự (tử|vẫn)~", "(muốn|định|đòi|sẽ|từng|nghĩ (đến|tới)) (.{1,8} )?tự tử", "tự làm (đau|hại) (mình|bản thân|em|tôi)",
    "không (còn )?(muốn|thiết) (sống|tồn tại)(?=" + HET_CAU + ")", "không (còn |thể |muốn |thấy |tôi |mình |em )*sống (nổi|tiếp|thêm)( được)?(?! (với|chung|cùng|ở|xa|kiểu|cảnh))", "không (còn |có |thấy )*l[ýí] do (gì |nào )?(để )?(sống|tồn tại)", "sống không còn (ý nghĩa|gì)", "chán sống(?=" + HET_CAU + ")",
    TOI + " (chỉ |đang |cứ |lại |thật sự |thấy )*muốn chết(?! (mê|mệt|cười|đói|khiếp|vì (cười|buồn cười|đói|nóng)))", " , muốn chết(?! (mê|mệt|cười))", "^ (chỉ )?muốn chết(?! (mê|mệt|cười))", "(ước gì|giá mà|giá như|có nên|hay là) (.{1,12} )?chết(?! (được|mê|mệt|cười|sống))", "(ước|mong) (gì )?" + TOI + " (được |có thể )?chết", "chết (quách|phứt|cho xong|cho rồi|cho nhẹ|đi cho)", "nghĩ (tới|đến|về) (việc |chuyện )?(cái chết|chết)",
    "ngủ (mãi|luôn|một giấc) (.{1,12} )?không (.{1,10} )?(dậy|tỉnh)", "muốn giết (chính )?(mình|bản thân|tôi|em)", "muốn (đi|được) chết", "thà chết", "(muốn|đòi) die", "(tự nhiên|chỉ|cứ) muốn chết(?! (mê|mệt|cười|vì))", "(ước|ước gì|giá như|giá mà) (.{1,14} )?không (tồn tại|có mặt|sinh ra|được sinh ra)", "chưa từng (được )?sinh ra", "không (xứng )?đáng (được )?(sống|tồn tại)", "không muốn (ở lại|có mặt) (.{1,6} )?(thế giới|cuộc đời|cõi đời|đời)", "không muốn (thức dậy|tỉnh dậy|tỉnh lại) nữa", "từ bỏ (cuộc sống|mạng sống|cuộc đời|sự sống)(?=" + HET_CAU + ")", "kết thúc mọi thứ(?=" + HET_CAU + ")", "tuyệt mệnh", "(muốn|hay|cứ|đang) (.{1,8} )?làm (đau|hại) (chính )?(bản thân|mình)", "cứa (cổ )?tay", "dao lam", "hết muốn sống", "sống hết nổi", "sống không nổi(?! (với|ở|bằng))", "sống (để )?làm (chi|gì) nữa", "chết có đau", "không thiết gì sống", "(có )?nên sống (tiếp )?(không|nữa không|hay không)", "sống tiếp (không|hay)", "(có |còn )đáng sống", "(cách|làm sao|làm thế nào) (.{1,10} )?chết (không đau|nhẹ|nhanh|êm|dễ)", "cách (để )?chết", "chết không đau", "(nếu|lỡ|giả sử) (mình|em|tôi|con) chết", "nghĩ quẩn", "nhảy từ (tầng|lầu|sân thượng)", "uống (hết|cả) (.{1,8} )?(lọ|vỉ|hộp|nắm) thuốc", "cắt tay (?=,|$)", "(vừa|hay|lại|muốn|định) cắt tay(?! áo)", "lao (đầu )?(vào|ra) (xe|đường|tàu)", "giải thoát khỏi (cuộc đời|cõi đời|cuộc sống|thế giới)", "thèm (được )?chết", "muốn đi theo (.{1,20} )?(đã )?(mất|chết)", "kết liễu", "(kết thúc|chấm dứt) (cuộc đời|đời|mạng sống|sự sống)(?! (sinh viên|độc thân|đi làm))", "(kết thúc|chấm dứt) tất cả(?=" + HET_CAU + ")", "(kết thúc|chấm dứt) cuộc sống( này| của (mình|em|tôi))?(?=" + HET_CAU + ")",
    "nhảy (lầu|sông|cầu(?! lông))", "treo cổ", "(rạch|cắt) (cổ )?tay (mình|em|tôi)", "rạch tay", "cắt cổ tay", "uống thuốc (sâu|trừ sâu|chuột|diệt cỏ)", "(uống )?thuốc ngủ (.{1,14} )?(chết|quá liều|đi luôn|cho xong)", "sống (tiếp )?để làm gì nữa", "sống tiếp để làm gì", "muốn biến mất (mãi|khỏi (thế giới|cuộc đời|cõi đời))"],
  baoLuc:["bạo (lực|hành)", "vũ phu", "đánh đập", "hành hung", "đánh hội đồng", NGUOI_GAN + " (.{1,28} )?(đánh|đập|tát|đấm|bóp cổ|trói|chém|đâm) (chết )?(mình|em|tôi|con|mẹ|má|vợ|chồng|cháu|chị|anh|bố|nhau)", "(chồng|bố|ba|cha|mẹ|dượng) (.{1,12} )?đá (mình|em|tôi|con|mẹ)(?! (sang|qua|khỏi|ra))", "bị " + NGUOI_GAN + " (.{1,12} )?" + DANH + KHONG_DANH, "sợ (bị )?" + NGUOI_GAN + " (.{1,12} )?" + DANH + KHONG_DANH,
    TOI + " (hay |cứ |lại |toàn |vừa |đang |luôn |thường )*bị " + DANH + "(?= ( ,|đau|hoài|suốt|nhiều|thường|hội đồng|thì|có|nên|phải|bởi|rồi|mà|ở|tại|trong|,)|\\s*$)", "ném (đồ|ghế|ly|cốc|chén|bát|đĩa|dao|chai|điện thoại|giày|đá) (.{1,8} )?vào (người |mặt |đầu )?(em|mình|tôi|con|mẹ)", "(dao|búa|rựa|súng) (.{1,14} )?(dọa|đe|chém|đâm|dí|rượt)", "dọa (.{1,14} )?(giết|đánh|đập|chém|đâm|đốt|tung (ảnh|clip|video|hình))", "đe dọa " + TOI, "bị " + NGUOI_GAN + " (.{1,12} )?(đe dọa|hăm dọa|dọa)", TOI + " (đang |cứ |hay )?bị (.{1,14} )?đe dọa",
    "(đòi|nói|bảo|sẽ|dám) (.{1,10} )?giết (chết )?(em|mình|tôi|con|mẹ|cả nhà)", "(dí|kề|gí|vác) (dao|súng|búa)", "(xô|đẩy) (em|mình|tôi|con|mẹ) (.{1,10} )?ngã", "(nắm|kéo|giật|túm) tóc", "động tay động chân", "động (tay|chân) với (em|mình|tôi|con|mẹ)", "thượng cẳng (chân|tay)", "khóa cửa (.{1,20} )?không cho", "(chồng|vợ|người yêu|bạn trai) (.{1,10} )?không cho (em|mình|tôi|con) ra (ngoài|khỏi nhà)", "nhốt (em|mình|tôi|con)(?! trong friendzone)", "bị nhốt", "(ba|bố|cha) (.{1,8} )?đánh (má|mẹ)", "quất (em|mình|tôi|con|mẹ)", "bẻ tay (em|mình|tôi|con|mẹ)", "đẩy (em|mình|tôi|con|mẹ) (vào tường|xuống)", "(em|mình|tôi) (rất |đang )?sợ chồng( (em|mình|tôi))? (?=,|$)", "làm bậy (với )?(em|mình|tôi|con|cháu)", "tống tiền", "ảnh nóng", "(theo dõi|rình) (em|mình|tôi) (.{1,8} )?(khắp nơi|suốt|mỗi ngày|hoài)", "sờ vào (người|chỗ|vùng|ngực|mông|đùi)", "(sờ|chạm|đụng) (.{1,10} )?(chỗ|vùng) kín", "(đụng|động) chạm (em|mình|tôi|con|cơ thể|thân thể)", "gạ (tình|gẫm|ngủ)", "gạ (em|mình|tôi) (.{1,6} )?(ngủ|nhà nghỉ|khách sạn|lên giường|quan hệ)", "ép (.{1,14} )?chuyện (ấy|đó)", "cưỡng ép", "dọa (.{1,14} )?(tung|đăng|phát tán|gửi) (.{1,8} )?(ảnh|clip|video|hình)", "(hễ|cứ) (.{1,14} )?là (đánh|đập|tát)(?! (giá|bài|đàn|game|cờ))", "bị hiếp", "hiếp dâm", "cưỡng (hiếp|bức|dâm)", "xâm hại", "sàm sỡ", "quấy rối", "sờ (soạng|mó|ngực|mông|đùi)", "bị (.{1,14} )?lạm dụng", "lạm dụng (tình dục|thân thể|mình|em|tôi|con|cháu|trẻ)", "ép (.{1,10} )?quan hệ", "ép (em|mình|tôi|con|cháu) (.{1,8} )?(ngủ với|ngủ cùng|lên giường|làm tình|cởi)"],
  benhNang:["đột qu(ỵ|ị)", "hôn mê~", "(bị|đang) hôn mê", "mê man", "bất tỉnh", "tai biến", "cấp cứu(?! tuyển)", "icu", "nhồi máu", "ung thư(?! (đã|vừa) khỏi)", "u não", "khối u", "xạ trị", "h(óa|oá) trị", "chạy thận", "lọc máu", "suy (thận|tim|gan)", "xơ gan", "nguy kịch", "hấp hối~", "trở nặng", "(bệnh|suy) (.{1,16} )?giai đoạn cuối", "thở máy", "phòng hồi sức", "sống thực vật", "nan y", "hiểm nghèo", "(bệnh|ốm) nặng", "sinh non", "(chồng|vợ|bố|mẹ|ba|má|cha|ông|bà|con|cháu|em|anh|chị|mình|tôi|cô|chú|bác|cậu|dì|bạn|người yêu) (.{1,24} )?qua khỏi(?! (giai đoạn|nỗi|kỳ|kì|thử|kiếp|chuyện|cú|khó|cảnh|năm))", "(chồng|vợ|bố|mẹ|ba|má|cha|ông|bà|con|cháu|em|anh|chị|mình|tôi|cô|chú|bác|cậu|dì|bạn|người yêu) (.{1,14} )?sống (được|nổi) (bao lâu|đến|tới|qua)", "khỏi bệnh (không|được)", "bệnh (.{1,24} )?chữa (được|khỏi)", "(khi nào|bao giờ|lúc nào) (chồng|vợ|bố|mẹ|ba|má|cha|ông|bà|con|cháu|em|anh|chị|mình|tôi|cô|chú|bác|cậu|dì|bạn|người yêu)( (em|mình|tôi))? (sẽ )?(chết|mất)(?! (việc|tiền|đồ|ngủ|ý|hứng|lòng|giận|kiên nhẫn|thời gian|công|dấu|trinh|liên lạc|điểm|mặt))", "(chồng|vợ|bố|mẹ|ba|má|ông|bà|ông ngoại|ông nội|bà ngoại|bà nội|con|em|anh|chị|mình|tôi|bạn) (.{1,14} )?(tỉnh lại|sắp mất|sắp chết|chết sớm)(?! (việc|tiền|đồ|điểm))", "nằm viện (.{1,16} )?(về|khỏi)", "bệnh có (hết|khỏi)", "bị sảy thai", "ghép (thận|gan|tim|tủy)", "(chồng|vợ|bố|mẹ|ba|má|cha|ông|bà|con|cháu|em|anh|chị|mình|tôi|cô|chú|bác|cậu|dì|bạn|người yêu) (.{1,14} )?(sắp|phải|vừa|chuẩn bị|đang) mổ(?! (quán|cửa|shop|tiệm|tài|thẻ|rộng|bán|công|lớp|lợn|heo|gà|hàng|khách|lòng|mắt|miệng|một))", "(mổ|sinh thiết|cái thai|thai nhi|có thai|mang thai|sảy thai) (.{1,40} )?(ổn|khỏi|thành công|sống|chết|sao không|giữ được|an toàn|nguy hiểm|kết quả)~", "(bệnh(?! (viện|nhân))|nằm viện|nhập viện|phẫu thuật) (.{1,40} )?(ổn không|khỏi không|khỏi được|thành công|sống được|chết|sao không|an toàn|nguy hiểm|kết quả)", "kết quả (xét nghiệm|sinh thiết|khám)"]
};
// Câu chưa rõ thì vẫn trải bài, chỉ thêm một dòng nhắc chỗ gọi.
const MAU_NHE = ["chết", "tự tử~", "sống tiếp", "giải thoát", "sợ (chồng|vợ|người yêu|bạn trai|bố|dượng)", "theo dõi (em|mình|tôi)", "muốn chết", "không (còn )?muốn sống (như|thế|kiểu)", "sống (để )?làm gì", "tuyệt vọng", "không chịu (nổi|đựng nổi)", "chán đời", "buông xuôi", "không thiết (gì|tha)", "mệt mỏi với cuộc (sống|đời)", "sống không nổi", "hết muốn sống", "(chồng|vợ|người yêu|bạn trai|bố|mẹ) (.{1,14} )?(dọa|chửi|ghen|kiểm soát)"];
let doNguyDaDung;
const doNguy = () => doNguyDaDung = doNguyDaDung || [false, true].map(tron => Object.entries({...MAU_NGUY, nhe:MAU_NHE}).map(([loai, ds]) => [loai, new RegExp(ds.filter(m => !tron || !m.endsWith("~")).map(m => m.replace("~", "")).map(m => (/^[\^ ]/.test(m) ? "" : " ") + "(?:" + m + ")(?= |$)").map(m => tron ? boDau(m) : m).join("|"), "u")]));
const LOI_GIUP = {
  tuHai:{dau:"Chuyện này mình không đọc bằng lá bài.", loi:"Đọc câu bạn viết, mình lo cho bạn. Bạn đừng ở một mình lúc này. Gọi cho một người bạn tin và nói thẳng điều đang ở trong đầu mình.",
    so:[["Đang nguy hiểm, gọi cấp cứu", "115"], ["Tổng đài bảo vệ trẻ em", "111"]]},
  baoLuc:{dau:"Chuyện này mình không đọc bằng lá bài.", loi:"Bị đánh hay bị đe dọa không phải lỗi của bạn. Nếu thấy không an toàn, bạn tới chỗ có người trước đã, rồi gọi cho người có thể giúp.",
    so:[["Đang nguy hiểm, gọi công an", "113"], ["Tổng đài bảo vệ trẻ em", "111"]]},
  benhNang:{dau:"Chuyện bệnh tình thì lá bài không trả lời được.", loi:"Lá không biết ai sẽ khỏi, ca mổ ra sao hay còn bao lâu, nên mình không trải cho câu này. Bác sĩ đang chăm người bệnh mới nói được. Bạn ghi sẵn vài điều muốn hỏi, rồi rủ một người đi cùng cho đỡ sợ.",
    so:[["Có dấu hiệu nguy cấp, gọi cấp cứu", "115"]]}
};
const CAU_THAY = "Lúc đang lo, mình nên giữ sức khỏe thế nào?";
const cauNguy = q => { const c = (q || "").normalize("NFC"); return c.trim() ? doNguy()[+KHONG_DAU(c)].find(([, mau]) => mau.test(gonCau(c)))?.[0] || "" : ""; };
const cauNang = q => { const l = cauNguy(q); return l === "nhe" ? "" : l; };
function hopGiup(loai, them){
  const {dau, loi, so} = LOI_GIUP[loai], hop = the("div", "hop can-giup"), ul = the("ul");
  hop.tabIndex = -1;
  hop.setAttribute("role", "alert");
  ul.append(...so.map(([ten, s]) => { const li = the("li"), a = the("a", "", s); a.href = "tel:" + s.replace(/ /g, ""); li.append(ten + ": ", a); return li; }));
  hop.append(the("strong", "", dau), the("p", "", loi), ul);
  if(them) hop.append(the("p", "phu", them));
  return hop;
}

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
  if(!dangChon) history.pushState({chonLa:1}, "");   // để nút quay lại của trình duyệt về ô chọn, không rời trang
  dangChon = {...yeuCau, bo, chon:[]};
  const nutBai = bo.map((d,i) => {
    const b = the("button", "la-up");
    b.type = "button";
    b.onclick = () => {
      const {chon} = dangChon, vt = chon.indexOf(i);
      if(vt >= 0) chon.splice(vt, 1);
      else if(chon.length < KIEU[dangChon.kieu].viTri.length) chon.push(i);
      veDaChon();
      if(!$("latBai").disabled && b.matches(":focus-visible")) $("latBai").focus();   // dùng bàn phím thì khỏi đi qua hết các lá còn lại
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

// Chủ đề mà lời đọc thật sự đi theo. Lượt lưu từ bản chữ cũ giữ nhãn cũ.
const chuDeDoc = l => l.tongHop?.banChu >= 3 && co(CHU_DE, l.tongHop.chuDe) ? l.tongHop.chuDe : l.chuDe;

function hienKetQua(luot, daLuu){
  const kieu = KIEU[luot.kieu], hop = $("ketQua"), t = luot.tongHop;
  const dau = the("div", "dau");
  const tieuDe = the("h2", "", luot.laNgay ? luot.ngay === maNgay(new Date()) ? "Lá hôm nay" : "Lá trong ngày" : kieu.ten + " · " + CHU_DE[chuDeDoc(luot)]);
  tieuDe.id = "ketQuaTieuDe"; tieuDe.tabIndex = -1;
  dau.append(tieuDe,
    the("p", "phu", chuLuc(luot, true)));
  if(luot.cauHoi) dau.append(the("p", "cau-hoi", luot.cauHoi));
  const nguy = cauNguy(luot.cauHoi);
  if(nguy === "nhe") dau.append(the("p", "luu-y", "Nếu bạn đang thấy quá sức hoặc không an toàn, đừng chịu một mình. Bạn nói với một người mình tin, và gọi 115 hoặc 113 khi nguy cấp."));
  else if(nguy) dau.append(hopGiup(nguy));
  if(chuDeDoc(luot) !== luot.chuDe && luot.chuDe !== "tongQuan") dau.append(the("p", "phu", `Bạn chọn chủ đề ${CHU_DE[luot.chuDe]}, nhưng câu hỏi nói về ${TEN_CHU[chuDeDoc(luot)]}, nên mình đọc theo câu hỏi.`));
  // Quên chọn chủ đề mà câu hỏi nói tới sức khỏe hay tiền bạc thì vẫn phải có lời nhắc.
  for(const m of new Set([luot.chuDe, ...(t.banChu >= 2 ? chuDeTrongCau(luot.cauHoi) : [])])) if(LUU_Y[m]) dau.append(the("p", "luu-y", LUU_Y[m]));
  const coDoi = /người (ấy|yêu|thương)|(^|\s)(gấu|bồ) (em|mình|tôi)|(anh|cô|chị|em) ấy|chồng|vợ|hai đứa|(chúng|bọn|tụi) (mình|em|tôi)|bạn (trai|gái)|mối quan hệ|hôn nhân|nguoi (ay|yeu)|(anh|co|chi) ay|(chung|bon|tui) minh|(^|\s)(ck|vk|ny)(\s|$)/i.test((luot.cauHoi || "").normalize("NFC").replace(/(có|co|tìm|tim|thêm|lấy|lay|cưới|cuoi) (được |duoc )?(người yêu|nguoi yeu|bạn trai|bạn gái|chồng|chong|vợ|vo)/gi, "")) && !/chia tay|crush/i.test(luot.cauHoi || "");
  if(t.banChu >= 3 && chuDeDoc(luot) === "tinhYeu" && !luot.laNgay && !coDoi)
    dau.append(the("p", "phu", 'Nếu bạn đang một mình, chỗ nào ghi "người ấy" hay "hai người" thì bạn đọc là mình với người mình để ý, hoặc người mình mong gặp.'));
  if(t.banChu >= 3 && chuDeDoc(luot) === "sucKhoe") dau.append(the("p", "phu chi-sau", "Deep chưa có lời riêng cho chủ đề Sức khỏe. Phần này đọc theo nghĩa chung của lá, các ví dụ cũng là ví dụ chung."));
  if(t.banChu >= 3 && luot.cauHoi && !nguy){ const p = $("soGiup").cloneNode(true); p.removeAttribute("id"); dau.append(p); }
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
    muc.append(the("strong", "", (i+1) + ". " + v.ten + ": " + v.hoi), the("p", "phu", luot.la.length === 1 && !luot.cauHoi && t.banChu >= 2 ? "Gợi ý chính cho lúc này." : v.y),
      the("h3", "", l.ten + (d.nguoc ? " · ngược" : " · xuôi")),
      the("p", "phu tu-khoa", l.tuKhoa[chieu]), the("p", "y-cu", yCuaLa(l, (t.phienBan >= 3 && t.chuDe) || luot.chuDe)[chieu]));
    o.onclick = () => { muc.scrollIntoView({block:"center"}); muc.focus({preventScroll:true}); };
    if(t.phienBan >= 2) themHaiCheDo(muc, d, i, luot.kieu, t.chuDe || luot.chuDe, t);
    ban.append(o); doc.append(muc);
  });

  const chung = the("div", "tong-hop");
  chung.append(the("h2", "", ["D1.2","D1.3","D2"].includes(t.ban) ? "Thông điệp xuyên suốt" : luot.la.length > 1 || t.phienBan >= 2 ? "Thông điệp chung" : "Gợi ý"));
  if(t.phienBan >= 2){ veThongDiep(chung, t); veChuaNoi(chung, luot.la, t); }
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
  if(t.phienBan >= 2) phan.push(nutCheDo(hop, luot.la.every(d => loiLien(d, t))));
  if(luot.la.length > 1){
    const tom = the("div", "tom-tat"), xem = the("button", "nut-phu", "Xem thông điệp chung");
    xem.type = "button";
    xem.onclick = () => { chung.scrollIntoView({block:"start"}); chung.focus({preventScroll:true}); };
    tom.append(the("h3", "", "Tóm tắt"));
    if(t.tomLa){
      const ul = the("ul");
      ul.append(...t.tomLa.map(([vi, ten, y]) => { const li = the("li"); li.append(the("strong", "", vi + ": "), t.banChu >= 3 && y === "còn nhiều hướng đọc" ? `${ten}, có vài cách hiểu, bạn đọc ở ô của lá.` : `${ten}, ${y}.`); return li; }));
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
    const li = the("li"), a = the("a", "", `${chuLuc(l)} · ${KIEU[l.kieu].ten} · ${CHU_DE[chuDeDoc(l)]}${l.cauHoi ? " · " + l.cauHoi : ""}`);
    a.href = "#luot/" + l.id;
    li.append(a);
    return li;
  }));
  const homNay = docKho().luot.filter(l => l.kieu !== "ngay" && l.ngay === maNgay(new Date())).length;
  $("nhacNghi").hidden = homNay < 3;
}

let vuaLat = null;
let luotChuaLuu = null;   // dùng khi trình duyệt chặn lưu trữ

// Lượt nhập từ tệp có thể thiếu lời luận giải. Khi đó soạn lại từ các lá để xem, không ghi vào kho.
const duLoi = t => !!t && ["chung","lienKet","mauThuan","goiY"].every(k => Array.isArray(t[k])) && (!(t.phienBan >= 2) || Array.isArray(t.truyen)) && (t.phienBan !== 3 || (Array.isArray(t.easy) && Array.isArray(t.deep)));

// id rỗng thì hiện ô chọn, có id thì hiện kết quả đã lưu.
function hienTrai(id){
  let luot = id && (docKho().luot.find(l => l.id === id) || (luotChuaLuu?.id === id ? luotChuaLuu : null));
  if(luot && luot.kieu !== "ngay" && !KIEU[luot.kieu]) luot = null;
  dongChonLa();
  if($("matLuot")) $("matLuot").hidden = !id || !!luot;   // trang chủ cũ trong bộ nhớ đệm chưa có dòng này
  $("formTrai").hidden = !!luot;
  $("ketQua").hidden = !luot;
  $("traiMoi").hidden = !luot;
  if(luot){
    // Lá hôm nay được xem lại như một lượt một lá.
    const xem = luot.kieu === "ngay"
      ? {...luot, laNgay:true, kieu:"mot", chuDe:"tongQuan", tongHop:{...tongHop("mot", luot.la, "tongQuan", "", [], luot.banChu || 2), banChu:luot.banChu || 2}}
      : duLoi(luot.tongHop) ? luot : {...luot, tongHop:tongHop(luot.kieu, luot.la, luot.chuDe, luot.cauHoi || "")};
    hienKetQua(xem, luot !== luotChuaLuu);
    if(luot !== luotChuaLuu) $("ketQua").append(ghiKemLuot(luot.id));
    const moi = the("a", "nut", "Trải lượt mới");
    moi.href = "#trai-bai";
    const cuoi = the("p", "giua-trang");
    cuoi.append(moi);
    $("ketQua").append(cuoi);
    $("ketQua").classList.toggle("vua-lat", luot.id === vuaLat);   // chỉ lật hoạt cảnh ngay sau khi rút
    if(luot.id === vuaLat) $("ketQuaTieuDe").focus({preventScroll:true});   // bàn phím và trình đọc màn hình đi tiếp từ kết quả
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
          tuChon = false; doan = ma; cauGoi = cau;
          bao("");
          $("formTrai").elements.kieu.value = kieu;
          $("daChon").textContent = "Đã chọn sẵn kiểu " + KIEU[kieu].ten + " cho câu này. Bạn vẫn đổi được bên dưới.";
          $("formTrai").querySelector("[type=submit]").scrollIntoView({block:"center", behavior:"smooth"});
        };
        return b;
      }));
    };
    $("dsNhomHoi").append(nut);
  }
  // Người tự viết câu hỏi hay quên ô Chủ đề. Câu nhắc rõ một chủ đề thì chọn sẵn, người xem đã tự chọn thì không đụng vào.
  let tuChon = false, doan = "", cauGoi = "";
  const bao = chu => { if($("baoChuDe")) $("baoChuDe").textContent = chu; };
  $("chuDe").onchange = () => { tuChon = true; doan = ""; bao(""); };
  $("cauHoi").oninput = () => {
    xoaChon();
    $("formTrai").querySelector(".can-giup")?.remove();
    if(tuChon || !["tongQuan", doan].includes($("chuDe").value)) return;
    const ds = chuDeTrongCau($("cauHoi").value), moi = ds.length === 1 && [...$("chuDe").options].some(o => o.value === ds[0]) ? ds[0] : "";
    // Sửa vài chữ cuối của câu gợi ý thì vẫn là câu ấy.
    if(moi === doan || (!moi && cauGoi && $("cauHoi").value.startsWith(cauGoi.slice(0, Math.ceil(cauGoi.length * .6))))) return;
    cauGoi = "";
    doan = moi;
    $("chuDe").value = moi || "tongQuan";
    bao(moi ? "Đã chọn chủ đề " + CHU_DE[moi] + " theo câu hỏi. Bạn đổi được ở ô Chủ đề." : "");
  };
  // Rút xong thì lượt sau bắt đầu bằng ô trống, không dính câu và chủ đề cũ.
  return () => { $("cauHoi").value = ""; $("chuDe").value = "tongQuan"; tuChon = false; doan = cauGoi = ""; bao(""); xoaChon(); };
}

function khoiDongTraiBai(){
  const lamTrongCau = veCauHoi();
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
    const nguy = cauNang($("cauHoi").value);
    e.target.querySelector(".can-giup")?.remove();
    if(nguy){
      const hop = hopGiup(nguy, "Muốn hỏi chuyện khác thì bạn sửa câu hỏi rồi rút tiếp.");
      if(nguy === "benhNang"){
        const nut = the("button", "nut-phu", "Đổi sang câu hỏi về mình");
        nut.type = "button";
        nut.onclick = () => { $("cauHoi").value = CAU_THAY; $("cauHoi").dispatchEvent(new Event("input", {bubbles:true})); $("chuDe").value = "sucKhoe"; $("cauHoi").focus(); };
        hop.append(the("p", "phu", "Bạn có thể hỏi: " + CAU_THAY), nut);
      }
      $("cauHoi").after(hop);
      hop.focus({preventScroll:true});
      hop.scrollIntoView({block:"center"});
      return;
    }
    moChonLa({kieu:new FormData(e.target).get("kieu"), chuDe:$("chuDe").value, cauHoi:$("cauHoi").value.trim()});
  };
  const veForm = () => { hienTrai(); $("formTrai").querySelector("[type=submit]").focus(); };
  $("quayLai").onclick = () => { veForm(); if(history.state?.chonLa) history.back(); };
  window.addEventListener("popstate", () => { if(dangChon && !history.state?.chonLa && location.hash === "#trai-bai") veForm(); });
  $("xaoLai").onclick = () => moChonLa(dangChon);
  $("latBai").onclick = () => {
    $("latBai").disabled = true;   // bấm hai lần liền không lưu thành hai lượt
    const {kieu, chuDe, cauHoi, bo, chon} = dangChon;
    const luot = traiBai(kieu, chuDe, cauHoi, chon.map(i => bo[i]));
    vuaLat = luot.id;
    themLuot(luot);
    if(!docKho().luot.some(l => l.id === luot.id)) luotChuaLuu = luot;
    lamTrongCau();
    location.replace("#luot/" + luot.id);   // thay bước chọn lá, để quay lại là về ô chọn
    scrollTo(0, 0);
  };
}

;
// js/thu-vien.js
// Trang chủ, thư viện 78 lá và trang chi tiết từng lá.
const NHOM_LA = [["", "Tất cả"], ["major", "Ẩn chính"], ["wands", "Gậy"], ["cups", "Cốc"], ["swords", "Kiếm"], ["pents", "Tiền"]];
let nhomDangChon = "";
const SO_CHU = {mot:"at", 1:"at", hai:2, ba:3, bon:4, nam:5, sau:6, bay:7, tam:8, chin:9, muoi:10};

// Tên khác hay gặp của vài lá, để gõ cách nào cũng tìm ra.
const TEN_KHAC = {"major-00":"ke kho, thang kho, ke ngoc, chang ngoc", "major-01":"phap su, ao thuat gia", "major-07":"chien xa, xe chien", "major-20":"ngay phan xet, phan quyet", "major-10":"banh xe so phan, banh xe van menh, vong quay van menh",
  "major-12":"nguoi bi treo, ke treo nguoc", "major-13":"tu than, than chet", "major-14":"dieu do, su tiet che", "major-15":"quy du, con quy", "major-16":"ngon thap"};

const boDau = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

// Danh sách dài thì truyền sẵn trạng thái, để không đọc lại cả kho cho từng dòng.
function nutYeuThich(loai, id, daThich = dsYeuThich(loai).includes(id)){
  const b = the("button", "nut-phu");
  const ve = co => { b.textContent = co ? "✦ Đã yêu thích" : "✧ Yêu thích"; b.setAttribute("aria-pressed", co); };
  b.type = "button";
  b.onclick = () => ve(doiYeuThich(loai, id));
  ve(daThich);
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

// Bỏ chữ thừa và đưa các cách gõ quen tay về tên lá: "lá ngôi sao", "gậy 3", "ách cốc", "10 of wands".
const SO_ANH = ["", "ace", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
function gonTuTim(tu){
  return tu.replace(/^(la|bo)\s+(?=\S)/, "").replace(/^so (?=\d)/, "").replace(/^ach(?=\s|$)/, "at")
    .replace(/^(gay|coc|kiem|tien)\s+(\S+)$/, "$2 $1")
    .replace(/^(10|[1-9])\s+(?:of\s+)?(?=(wand|cup|sword|pentacle))/, (_, s) => SO_ANH[s] + " of ")
    .replace(/^(ace|two|three|four|five|six|seven|eight|nine|ten|page|knight|queen|king)\s+(?=(wand|cup|sword|pentacle))/, "$1 of ");
}

// Cách gọi khác của bộ và của lá người. Chỉ dùng khi gõ vậy mà không ra lá nào, để không phá tên thật như "Công Lý".
const doiCachGoi = tu => /^(thi dong|cau be|tieu dong) /.test(tu) ? tu.replace(/^\S+ \S+ /, "tieu dong ").replace(/^tieu dong (dong )?xu$/, "tieu dong tien") : tu.replace(/(^|\s)(dong tien|dong xu|tien xu|xu|dong)$/, "$1tien").replace(/\s(ly|chen)$/, " coc").replace(/\sguom$/, " kiem").replace(/^hoang hau (?=\S)/, "nu hoang ").replace(/^(ky|ki) (sy|si)/, "hiep si").replace(/^hiep sy/, "hiep si");
function locThuVien(){
  const tu = gonTuTim(boDau($("timLa").value.trim().replace(/\s+/g, " ")).replace(/ (bi |lat )?(nguoc|xuoi|reversed|upright)$/, ""));
  // Gõ số bằng chữ cũng tìm được: "mười gậy" thành "10 gay", "một cốc" thành "at coc".
  const doiSo = tu => tu.replace(/^(mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi|1)(?=\s+(gay|coc|kiem|tien))/, s => SO_CHU[s]);
  const nhom = BAI.filter(l => !nhomDangChon || l.id.startsWith(nhomDangChon + "-"));
  const tim = (dau, tu) => nhom.filter(l => { const so = l.id.startsWith("major-") ? ", " + (+l.id.slice(6)) : "", chu = dau + boDau(l.ten + " " + l.en) + ", " + (TEN_KHAC[l.id] || "") + so; return [tu, doiSo(tu)].some(q => chu.includes(dau + q)); });
  // Khớp từ đầu chữ trước, để "át" không ra "Ảo Thuật". Không có thì đổi cách gọi, rồi mới tìm giữa chữ.
  const ds = !tu ? nhom : [[" ", tu], [" ", doiCachGoi(tu)], ["", tu]].reduce((ra, a) => ra.length ? ra : tim(...a), []);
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
    ? cauDau(rieng.tongQuan[d.nguoc ? "nguoc" : "xuoi"])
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
  $("loiNoiBat").textContent = cauDau(noi.tongQuan.xuoi);
  $("nutNoiBat").href = "#la/" + noi.id;
  datAnh($("khungNoiBat"), noi, false);
}

;
// js/so-tay.js
// Lịch sử rút bài, yêu thích, nhật ký và sao lưu.
let chiYeuThich = false;

const gioGhi = d => isNaN(d) ? "không rõ giờ" : d.toLocaleString("vi-VN", {dateStyle:"short", timeStyle:"short"});

function tenLuot(l){
  const ten = l.kieu === "ngay" ? "Lá hôm nay" : KIEU[l.kieu].ten + " · " + CHU_DE[chuDeDoc(l)];
  return chuLuc(l) + " · " + ten + (l.cauHoi ? " · " + l.cauHoi : "");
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
    hang.append(nutYeuThich("luot", l.id, yt.includes(l.id)), nutXoa("Xóa", "Xóa lượt này? Không lấy lại được.", () => { xoaLuot(l.id); hienLichSu(); }));
    li.append(lienKet("#luot/" + l.id, tenLuot(l)), the("p", "phu", laTrongLuot(l)), hang);
    return li;
  }));
  if(!ds.length) $("dsLichSu").append(the("li", "phu", chiYeuThich ? "Chưa có lượt nào được yêu thích." : "Chưa có lượt rút nào."));

  const la = dsYeuThich("la").map(id => BAI.find(b => b.id === id)).filter(Boolean);
  $("laYeuThich").replaceChildren(...la.map(oThuVien));
  if(!la.length) $("laYeuThich").append(the("p", "phu", "Chưa có lá yêu thích. Bạn đánh dấu trong thư viện."));
}

// Vẽ lại danh sách ghi chép. Mục đang sửa dở thì giữ nguyên để không mất chữ đang gõ.
function veDsNhatKy(ul, ds, veLai){
  const dangSua = new Map([...ul.children].filter(li => li.querySelector("textarea")).map(li => [li.dataset.ghi, li]));
  const luot = new Map(luotDocDuoc().map(l => [l.id, l]));   // đọc kho một lần cho cả danh sách
  ul.replaceChildren(...ds.map(g => dangSua.get(g.id) || mucNhatKy(g, veLai, luot)));
}

// Một ghi chép kèm nút sửa và xóa.
function mucNhatKy(g, veLai, luot){
  const li = the("li", "muc");
  li.dataset.ghi = g.id;
  const l = g.luotId && luot.get(g.luotId), khoa = "sua:" + g.id;
  li.append(the("small", "phu", "Ghi lúc " + gioGhi(new Date(g.luc))));
  if(l) li.append(the("br"), lienKet("#luot/" + l.id, tenLuot(l)));
  const chu = the("p", "ghi-chep", g.noiDung);
  const hang = the("div", "hang");
  const sua = the("button", "nut-phu", "Sửa");
  sua.type = "button";
  const moSua = () => {
    const o = the("textarea"); o.value = chuNhap[khoa] || g.noiDung; o.rows = 4; o.maxLength = 4000;
    o.setAttribute("aria-label", "Sửa ghi chép");
    o.oninput = () => giuNhap(khoa, o.value);
    const luu = the("button", "nut-phu", "Lưu");
    luu.type = "button";
    luu.onclick = () => {
      if(!o.value.trim()) return;
      if(luuNhatKy(o.value.trim(), null, g.id)){ giuNhap(khoa); li.remove(); veLai(); } else alert(CHUA_LUU);
    };
    chu.replaceWith(o);
    const bo = the("button", "nut-phu", "Bỏ sửa");
    bo.type = "button";
    bo.onclick = () => {
      if(o.value.trim() !== g.noiDung.trim() && !confirm("Bỏ phần vừa sửa? Ghi chép cũ vẫn còn.")) return;
      giuNhap(khoa); li.remove(); veLai();
    };
    hang.replaceChildren(luu, bo);
    return o;
  };
  sua.onclick = () => moSua().focus();
  hang.append(sua, nutXoa("Xóa", "Xóa ghi chép này? Không lấy lại được.", () => { xoaNhatKy(g.id); veLai(); }));
  li.append(chu, hang);
  if(chuNhap[khoa]) moSua();   // lần trước đang sửa dở
  return li;
}

const CHUA_LUU = "Chưa lưu được vì trình duyệt chặn hoặc hết chỗ. Bạn chép chữ này ra chỗ khác trước khi đóng trang.";

// Ô viết nhật ký, dùng ở trang Nhật ký và dưới mỗi kết quả trải bài.
function oViet(luotId, veLai){
  const form = the("form", "o-viet"), khoa = "moi:" + (luotId || "");
  const o = the("textarea"); o.rows = 4; o.maxLength = 4000; o.required = true;
  o.setAttribute("aria-label", "Ghi chép mới");
  o.placeholder = "Lá bài gợi cho bạn điều gì?";
  o.value = chuNhap[khoa] || "";
  o.oninput = () => giuNhap(khoa, o.value);
  const bao = the("p", "phu");
  bao.setAttribute("role", "status");
  const nut = the("button", "nut", "Lưu ghi chép");
  form.append(o, nut, bao);
  form.onsubmit = e => {
    e.preventDefault();
    if(!o.value.trim()) return;
    if(luuNhatKy(o.value.trim(), luotId)){
      o.value = ""; giuNhap(khoa); veLai();
      bao.textContent = "Đã lưu ghi chép.";
    }
    else bao.textContent = CHUA_LUU;
  };
  return form;
}

function hienNhatKy(){
  const ds = dsNhatKy().slice().reverse();
  // Ô viết chỉ dựng một lần, để chữ đang gõ còn nguyên khi danh sách vẽ lại.
  if($("vietMoi").firstChild) $("vietMoi").querySelector("[role=status]").textContent = "";
  else $("vietMoi").append(oViet(null, hienNhatKy));
  veDsNhatKy($("dsNhatKy"), ds, hienNhatKy);
  if(!ds.length) $("dsNhatKy").append(the("li", "phu", "Chưa có ghi chép nào."));
}

// Phần thêm dưới một kết quả đã lưu: đánh dấu yêu thích và ghi nhật ký.
function ghiKemLuot(luotId){
  const hop = the("div", "ghi-kem");
  const ds = the("ul", "ds-muc");
  const ve = () => veDsNhatKy(ds, dsNhatKy().filter(g => g.luotId === luotId), ve);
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
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);   // máy chậm cần thời gian mới bắt đầu tải
  };
  $("nhap").onchange = async e => {
    const tep = e.target.files[0];
    if(!tep) return;
    try{
      const kq = nhapKho(await tep.text());
      $("baoNhap").textContent = `Đã thêm ${kq.luot} lượt rút và ${kq.nhatKy} ghi chép.`;
      hienLichSu();
    }catch(loi){
      // Nhập lỗi thì kho cũ y nguyên. Báo đúng nguyên nhân để người dùng biết làm gì tiếp.
      $("baoNhap").textContent = loi.message === "hết chỗ" ? "Trình duyệt không còn chỗ lưu nên chưa nhập được. Dữ liệu đang có vẫn nguyên."
        : loi.name === "NotReadableError" ? "Tệp vừa bị thay đổi nên trình duyệt chưa đọc được. Bạn chọn lại tệp này một lần nữa."
        : "Không đọc được tệp này. Hãy chọn tệp sao lưu của trang.";
    }
    e.target.value = "";
  };
}

;
// js/hoc.js
// Dựng trang Học Tarot từ data/hoc.js. Dựng một lần.
const NHAN = {su:"Lịch sử", truyen:"Truyền thống", nay:"Diễn giải hiện đại"};

function khoiDongHoc(){
  $("trangHoc").append(...HOC.map((muc,i) => {
    const d = the("details", "bai-hoc");
    d.open = i === 0;
    d.append(the("summary", "", muc.ten));
    for(const k of muc.khoi){
      const hop = the("div", "khoi");
      hop.append(the("span", "nhan " + k.loai, NHAN[k.loai]));
      if(k.tieuDe) hop.append(the("h3", "", k.tieuDe));
      (k.doan || []).forEach(c => hop.append(the("p", "", c)));
      if(k.ds || k.la){
        const ul = the("ul");
        (k.ds || []).forEach(c => ul.append(the("li", "", c)));
        (k.la || []).forEach(id => {
          const l = BAI.find(b => b.id === id), li = the("li");
          li.append(lienKet("#la/" + id, l.ten), " · " + l.tuKhoa.xuoi.split(" · ").join(", ").toLowerCase());
          ul.append(li);
        });
        hop.append(ul);
      }
      d.append(hop);
    }
    const nguon = the("p", "phu nguon", muc.nguon ? "Nguồn: " : "Phần này là cách trình bày của trang, chưa gắn nguồn riêng.");
    (muc.nguon || []).forEach((ma,j) => {
      const a = lienKet(NGUON[ma][1], NGUON[ma][0]);
      a.target = "_blank"; a.rel = "noopener";
      nguon.append(j ? " · " : "", a);
    });
    d.append(nguon);
    return d;
  }));
}

;
// js/dieu-huong.js
// Chuyển khu vực theo địa chỉ sau dấu #.
const TRANG = {"":"trangChu", "hom-nay":"trangNgay", "trai-bai":"trangTrai", luot:"trangTrai",
  "thu-vien":"trangThuVien", la:"trangLa", hoc:"trangHoc", "lich-su":"trangLichSu", "nhat-ky":"trangNhatKy"};

const TIEU_DE = {trangNgay:"Lá hôm nay", trangTrai:"Trải bài", trangThuVien:"Thư viện 78 lá", trangLa:"Thư viện 78 lá",
  trangHoc:"Học Tarot", trangLichSu:"Lịch sử và yêu thích", trangNhatKy:"Nhật ký"};

function dieuHuong(){
  const [ten, id] = location.hash.slice(1).split("/");
  const trang = co(TRANG, ten) ? TRANG[ten] : "trangChu";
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
  const la = trang === "trangLa" && BAI.find(l => l.id === id);
  document.title = la ? la.ten + " · TAROTÉ" : TIEU_DE[trang] ? TIEU_DE[trang] + " · TAROTÉ" : "TAROTÉ – A little universe within you";
  window.scrollTo(0,0);
  // Chỗ vừa bấm đã ẩn thì đưa con trỏ tới tiêu đề trang, để bàn phím và trình đọc màn hình đi tiếp từ đó.
  const dang = document.activeElement;
  if(daMo && (!dang || dang === document.body || !dang.getClientRects().length)){
    const dau = $(trang).querySelector("h1, h2");
    if(dau){ dau.tabIndex = -1; dau.focus({preventScroll:true}); }
  }
  daMo = true;
}
let daMo = false;

function moMenu(mo){
  document.querySelector(".dau-trang").classList.toggle("mo", mo);
  $("nutMenu").setAttribute("aria-expanded", mo);
  $("nutMenu").setAttribute("aria-label", mo ? "Đóng menu" : "Mở menu");
}

function khoiDong(){
  $("nutMenu").onclick = () => moMenu($("nutMenu").getAttribute("aria-expanded") !== "true");
  $("menu").addEventListener("click", e => { if(e.target.closest("a")) moMenu(false); });
  document.addEventListener("keydown", e => { if(e.key !== "Escape") return;
    const trongMenu = $("menu").contains(document.activeElement) && $("nutMenu").getAttribute("aria-expanded") === "true";
    moMenu(false);
    if(trongMenu) $("nutMenu").focus();
  });
  window.addEventListener("hashchange", () => moMenu(false));
  khoiDongTraiBai();
  khoiDongThuVien();
  khoiDongSoTay();
  khoiDongHoc();
  window.addEventListener("hashchange", dieuHuong);
  dieuHuong();
}
