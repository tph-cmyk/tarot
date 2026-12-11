// Tổng hợp nhiều lá bằng quy tắc viết sẵn. Trả về {chung, lienKet, mauThuan, goiY}.
const CHAT_Y = {"Gậy":"hành động và nhiệt huyết", "Cốc":"cảm xúc và quan hệ", "Kiếm":"suy nghĩ và lời nói", "Tiền":"tiền bạc, công việc và cơ thể"};
const SO_Y = {1:"khởi đầu", 2:"cân bằng và lựa chọn", 3:"mở rộng và hợp tác", 4:"ổn định", 5:"va chạm và thử thách",
  6:"hài hòa lại", 7:"xem xét và giữ vững", 8:"chuyển động và rèn luyện", 9:"gần đến đích", 10:"trọn một chu kỳ"};
// Theo cách ghép nguyên tố của giới huyền học cận đại, dùng như gợi ý đọc bài.
const NGHICH = ["Lửa+Nước", "Khí+Đất"];
const THUAN = ["Lửa+Khí", "Nước+Đất"];

const laCap = (ds, a, b) => ds.includes(a + "+" + b) || ds.includes(b + "+" + a);
const khoa = x => x.l.tuKhoa[x.nguoc ? "nguoc" : "xuoi"].split(" · ").join(" và ").toLowerCase();

function tongHop(kieu, la){
  const viTri = KIEU[kieu].viTri;
  const ds = la.map((d,i) => ({l:BAI.find(b => b.id === d.id), nguoc:d.nguoc, vi:viTri[i].ten}));
  const n = ds.length, kq = {chung:[], lienKet:[], mauThuan:[], goiY:[]};

  if(n > 1){
    const chinh = ds.filter(x => x.l.arcana === "major").length;
    if(chinh >= Math.ceil(n/2)) kq.chung.push(`Có ${chinh} trên ${n} lá Ẩn chính. Chuyện này có thể chạm tới điều lớn với bạn.`);
    else if(chinh === 0) kq.chung.push("Không có lá Ẩn chính. Trọng tâm nằm ở những việc hằng ngày bạn chỉnh được.");

    const chat = {};
    ds.forEach(x => { if(x.l.chat) chat[x.l.chat] = (chat[x.l.chat] || 0) + 1; });
    const xep = Object.entries(chat).sort((a,b) => b[1] - a[1]);
    if(xep.length && xep[0][1] >= Math.max(2, Math.ceil(n*0.4)) && xep[0][1] !== xep[1]?.[1])
      kq.chung.push(`Chất ${xep[0][0]} nổi bật. Phần ${CHAT_Y[xep[0][0]]} đang được nhắc nhiều.`);
    if(n === 10){
      const thieu = Object.keys(CHAT_Y).filter(c => !chat[c]);
      thieu.forEach(c => kq.chung.push(`Vắng chất ${c}. Bạn có thể đang ít để ý phần ${CHAT_Y[c]}.`));
    }

    const nguoc = ds.filter(x => x.nguoc).length;
    if(nguoc > n/2) kq.chung.push("Phần lớn là lá ngược. Có thể nhiều thứ đang vướng bên trong, nên đi chậm.");
    else if(nguoc === 0) kq.chung.push("Cả bộ đều xuôi. Các chủ đề đang lộ ra khá rõ, bạn dễ bắt tay làm.");

    const so = {};
    ds.forEach(x => { if(x.l.arcana === "minor" && x.l.so <= 10) (so[x.l.so] ||= []).push(x.l.ten); });
    Object.entries(so).filter(e => e[1].length > 1).forEach(([s,ten]) =>
      kq.lienKet.push(`${ten.join(", ")} cùng mang số ${s}. Chủ đề ${SO_Y[s]} đang lặp lại.`));
    const hoangGia = ds.filter(x => x.l.arcana === "minor" && x.l.so > 10);
    if(hoangGia.length > 1) kq.lienKet.push(`Có ${hoangGia.length} lá hoàng gia. Chuyện có thể liên quan tới vài người hoặc vài vai của bạn.`);

    CAP_LA.forEach(([a,b,loai,loi]) => {
      const x = ds.find(d => d.l.id === a), y = ds.find(d => d.l.id === b);
      if(x && y) (loai === "cung" && x.nguoc === y.nguoc ? kq.lienKet : kq.mauThuan).push(
        `${x.l.ten} và ${y.l.ten}: ` + (loai === "cung" && x.nguoc !== y.nguoc
          ? "hai lá cùng chủ đề nhưng một lá đang ngược. Xem chỗ nào chưa thông." : loi));
    });

    (SO_CAP[kieu] || []).forEach(([i,j]) => {
      const a = ds[i], b = ds[j];
      const dau = `${a.vi} nói về ${khoa(a)}. ${b.vi} nói về ${khoa(b)}.`;
      const e = [a.l.nguyenTo, b.l.nguyenTo];
      if(e[0] && e[1] && laCap(NGHICH, ...e))
        kq.mauThuan.push(`${dau} Nguyên tố ${e[0]} và ${e[1]} dễ kéo nhau, nên cần dung hòa.`);
      else if(a.nguoc !== b.nguoc)
        kq.mauThuan.push(`${dau} ${(a.nguoc ? b : a).vi} đang thuận hơn, ${(a.nguoc ? a : b).vi.toLowerCase()} còn vướng.`);
      else if(e[0] && e[1] && (e[0] === e[1] || laCap(THUAN, ...e)))
        kq.lienKet.push(`${dau} Hai ý này đi cùng chiều, có thể đọc thành một mạch.`);
    });
  }

  const chon = ds[viTri.findIndex(v => v.ten === "Lời khuyên")] || ds[n-1];
  const chieu = chon.nguoc ? "nguoc" : "xuoi";
  if(n > 1) kq.goiY.push(`Lấy gợi ý từ ${chon.l.ten} ở vị trí ${chon.vi.toLowerCase()}.`);
  kq.goiY.push(chon.l.viec[chieu], chon.l.hoi);
  return kq;
}
