// Lớp dữ liệu 78 lá: mỗi lá một bản ghi THE(id, {...}), được chia vào các bảng cũ để mã dùng chung.
// Nguồn lời Waite: A. E. Waite, The Pictorial Key to the Tarot, 1910, bản trên Wikisource. Bản tiếng Việt là tóm ý của TAROTÉ.
// Lượt lưu trước bản D2 không dùng lớp này, nên hiện y như cũ.
const MOI_THE = new Set(), HUONG_THEM = {}, HINH_THEM = [];
const CD_THE = ["tinhYeu","congViec","taiChinh","banThan"];
const VAI_THE = ["hienTai","daQua","goc","canTro","khuyen","huongDi","mong","ban","ngoai"];

function THE(id, r){
  MOI_THE.add(id);
  const mau = {hinh:r.h.slice(0,4).map(v => [v[0], v[2]]), waite:{x:r.w[0], n:r.w[1], ghi:r.ghi}, so:r.so, viSao:r.viSao, vai:{}};
  VAI_THE.forEach((v,i) => mau.vai[v] = [r.x.vai[i], r.n.vai[i]]);
  const cd = {x:{}, n:{}}, ke = {x:{}, n:{}}, ket = {x:{}, n:{}}, dd = {};
  for(const c of ["x","n"]){
    const d = r[c];
    mau[c] = {de:d.loi, vd:"Ví dụ: " + d.vd, sau:d.sau, viec:d.viec, vs:d.vs, hoi:d.hoi, ...(c === "n" ? {loai:d.loai} : {})};
    for(const t of CD_THE){
      const [y, qua, nay, goc, can, khuyen, toi, hoi, loai, chot] = d[t];
      cd[c][t] = [y, qua, nay, goc, can, khuyen, toi];
      ke[c][t] = [nay, qua, toi];
      ket[c][t] = [hoi, loai, chot];
    }
    dd[c] = {du:!!d.du, hinh:d.dd[0], sach:d.dd[1]};
  }
  MAU_LA[id] = mau; CHU_DE_LA[id] = cd; KE[id] = ke; KET_LA[id] = ket;
  SAU_LA[id] = {hinh:r.h, waiteHinh:r.ta, hienDai:r.hd, chon:r.chon, khac:r.khac, he:r.he};
  COT_LOI[id] = r.cot; GIOI_HAN[id] = r.gh; HUONG_THEM[id] = r.huong;
  LOI_LA[id] = {x:r.x.loi, n:r.n.loi}; NET_LA[id] = {x:r.x.net, n:r.n.net}; DAC_DIEM[id] = dd;
}

// Năm nét thêm cho đủ 78 lá. Nét là diễn giải riêng của TAROTÉ.
Object.assign(NET, {
  gan:{ten:"sự gắn kết và quý nhau", ngam:{
    tinhYeu:"Đáng ngẫm là bạn đang chăm mối này bằng việc gì cụ thể.",
    congViec:"Đáng ngẫm là ai đang thật sự đi cùng bạn trong việc này.",
    taiChinh:"Đáng ngẫm là tiền đang giúp hay đang làm khó một mối quan hệ.",
    banThan:"Đáng ngẫm là bạn đối xử với mình có ấm như với người khác không."}},
  hoa:{ten:"sự điều hòa và chừng mực", ngam:{
    tinhYeu:"Đáng ngẫm là hai bên đang cần thêm hay bớt điều gì để vừa nhau.",
    congViec:"Đáng ngẫm là phần việc nào đang lệch nhịp so với phần còn lại.",
    taiChinh:"Đáng ngẫm là khoản chi nào cần chỉnh cho vừa sức.",
    banThan:"Đáng ngẫm là nhịp nào bạn giữ được lâu mà không gắng."}},
  cong:{ten:"công sức đang được bỏ vào", ngam:{
    tinhYeu:"Đáng ngẫm là công bạn bỏ ra có đến đúng chỗ người kia cần.",
    congViec:"Đáng ngẫm là việc nào đáng nhận phần sức lớn nhất.",
    taiChinh:"Đáng ngẫm là sức bạn bỏ ra đang được trả lại thế nào.",
    banThan:"Đáng ngẫm là bạn đang rèn điều gì và để làm gì."}},
  tranh:{ten:"va chạm và giằng co", ngam:{
    tinhYeu:"Đáng ngẫm là hai người đang cãi về chuyện gì thật sự.",
    congViec:"Đáng ngẫm là va chạm nào đáng bàn, va chạm nào nên bỏ qua.",
    taiChinh:"Đáng ngẫm là điều kiện nào đang gây tranh cãi về tiền.",
    banThan:"Đáng ngẫm là hai điều nào trong bạn đang giành chỗ nhau."}},
  dung:{ten:"khoảng dừng và chờ", ngam:{
    tinhYeu:"Đáng ngẫm là bạn đang chờ để hiểu thêm hay chờ để khỏi quyết.",
    congViec:"Đáng ngẫm là điều gì nên chín thêm trước khi bạn làm tiếp.",
    taiChinh:"Đáng ngẫm là quyết định nào chưa cần làm ngay.",
    banThan:"Đáng ngẫm là khoảng lặng này đang cho bạn thấy điều gì."}}
});
Object.assign(HO_NET, {gan:"sang", hoa:"sang", cong:"dong", tranh:"dong", dung:"tai"});

function capThem(k, diem, tinhYeu, congViec, taiChinh, banThan){ NET_DOI[k] = {tinhYeu, congViec, taiChinh, banThan}; DIEM_DOI[k] = diem; }
capThem("gan|tranh", "Chỗ ngược nhau là một bên muốn gần, một bên đang chạm nhau.",
  "Cãi nhau chưa phải hết thương, nhưng cần nói đúng chuyện.", "Giữ người đi cùng thì nên nói rõ chỗ không ý trước.",
  "Tiền chung nên có điều kiện rõ để khỏi mất lòng.", "Thương mình và gắt với mình khó đi cùng lâu.");
capThem("hoa|tranh", "Chỗ ngược nhau là pha cho vừa hay đẩy cho thắng.",
  "Tìm điểm vừa cho cả hai thường bền hơn tìm người đúng.", "Sắp lại nhịp chung có thể gỡ được nhiều chuyện cãi.",
  "Chia phần rõ giúp bớt tranh cãi về tiền.", "Không phần nào trong bạn phải thắng hẳn phần kia.");
capThem("hoa|voi", "Chỗ ngược nhau là làm từ tốn hay làm cho nhanh.",
  "Đi chậm một nhịp giúp cảm xúc và hiểu biết gặp nhau.", "Làm đều tay thường đỡ phải sửa hơn làm gấp.",
  "Chi theo nhịp đã định giữ bạn khỏi quyết theo hứng.", "Vội không sai, nhưng sức của bạn cần được chia đều.");
capThem("dung|voi", "Chỗ ngược nhau là đợi thêm hay đi ngay.",
  "Chờ để hiểu khác với chờ để né.", "Một khoảng dừng ngắn đủ để kiểm điều còn thiếu.",
  "Khoản chưa rõ thì để lại đã là một quyết định ổn.", "Bạn được phép chưa biết thêm một lúc.");
capThem("dung|cong", "Chỗ ngược nhau là nghỉ tay hay làm tiếp.",
  "Chăm mối này cũng cần lúc để yên.", "Làm và nghỉ cần được xếp lịch như nhau.",
  "Kiếm thêm và giữ lại cần đi xen nhau.", "Nghỉ không xóa công bạn đã bỏ ra.");
capThem("cong|xuong", "Chỗ ngược nhau là còn sức làm hay đang cạn.",
  "Người đang mệt khó bỏ thêm công, nên chia phần cho vừa.", "Việc nhỏ làm được vẫn đáng tính khi đang đuối.",
  "Kiếm lại từng chút thực tế hơn gỡ một lần.", "Làm một việc nhỏ có thể giúp bạn thấy mình còn đó.");
NET_CHUYEN.push("tranh>hoa","tranh>gan","dung>cong","dung>mo","xuong>cong","xuong>gan","cong>vung","nang>hoa","voi>hoa","voi>dung","nang>dung");
