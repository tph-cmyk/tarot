// Lưu lượt rút trên trình duyệt. Lượt đã lưu không bao giờ bị rút lại.
// Dạng lưu: {phienBan:2, luot:[{id, ngay, luc, kieu, la:[{id, nguoc}]}]}
const KHO = "tarot.v2";

function maNgay(d){ return [d.getFullYear(), d.getMonth()+1, d.getDate()].join("-"); }

function docKho(){
  const trong = {phienBan:2, luot:[]};
  try{
    const raw = localStorage.getItem(KHO);
    if(raw){
      try{
        const k = JSON.parse(raw);
        if(Array.isArray(k.luot)) return k;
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
const dsYeuThich = loai => docKho().yeuThich?.[loai] || [];
function doiYeuThich(loai, id){
  const kho = docKho();
  const yt = kho.yeuThich ||= {la:[], luot:[]};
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
function xoaNhatKy(id){
  const kho = docKho();
  kho.nhatKy = (kho.nhatKy || []).filter(g => g.id !== id);
  ghiKho(kho);
}
function xoaLuot(id){
  const kho = docKho();
  kho.luot = kho.luot.filter(l => l.id !== id);
  if(kho.yeuThich) kho.yeuThich.luot = kho.yeuThich.luot.filter(x => x !== id);
  (kho.nhatKy || []).forEach(g => { if(g.luotId === id) g.luotId = null; });   // ghi chép vẫn giữ
  ghiKho(kho);
}

// Gộp tệp sao lưu vào dữ liệu đang có. Mục trùng id giữ bản đang có, không ghi đè.
function nhapKho(vanBan){
  const moi = JSON.parse(vanBan);
  if(moi?.phienBan !== 2 || !Array.isArray(moi.luot)) throw new Error("sai dạng");
  const kho = docKho(), coLa = id => BAI.some(b => b.id === id);
  const kq = {luot:0, nhatKy:0};
  for(const l of moi.luot){
    const hopLe = l && typeof l.id === "string" && typeof l.ngay === "string" && Array.isArray(l.la) && l.la.every(d => coLa(d?.id))
      && (l.kieu === "ngay" ? l.la.length === 1 : KIEU[l.kieu]?.viTri.length === l.la.length && CHU_DE[l.chuDe]);
    if(hopLe && !kho.luot.some(x => x.id === l.id)){ kho.luot.push(l); kq.luot++; }
  }
  kho.luot.sort((a,b) => thoiDiem(a) - thoiDiem(b));
  const nk = kho.nhatKy ||= [];
  for(const g of Array.isArray(moi.nhatKy) ? moi.nhatKy : [])
    if(g && typeof g.id === "string" && typeof g.noiDung === "string" && !nk.some(x => x.id === g.id)){ nk.push(g); kq.nhatKy++; }
  const yt = kho.yeuThich ||= {la:[], luot:[]};
  for(const loai of ["la","luot"])
    yt[loai] = [...new Set([...yt[loai], ...(moi.yeuThich?.[loai] || []).filter(x => typeof x === "string")])];
  if(!ghiKho(kho)) throw new Error("không lưu được");
  return kq;
}

// Lượt chuyển từ bản cũ không có giờ rút, chỉ có ngày.
function thoiDiem(l){
  if(l.luc) return new Date(l.luc);
  const [n,t,g] = l.ngay.split("-").map(Number);
  return new Date(n, t-1, g);
}
