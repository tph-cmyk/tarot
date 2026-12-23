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
const cauDau = t => t.split(/(?<=[.?])\s+/)[0];
const mauLa = id => (typeof MAU_LA === "undefined" ? undefined : MAU_LA[id]);

// Đổi cụm mở đầu lặp khung ở câu vị trí. Giữ ý có điều kiện, chọn theo nội dung câu nên mỗi câu luôn ra một kiểu.
// $ là phần còn lại của câu. Kiểu có "không" ở cuối không dùng khi phần còn lại đã mang ý phủ định.
const KHUNG = {bat:true};   // lượt lưu trước D2 tắt cờ này để hiện như cũ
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
  return cau.split(/(?<=[.?])\s+/).map(c => {
    for(const [mau, kieu] of KHUNG_MO){
      const m = c.match(mau);
      if(!m) continue;
      let h = 0; for(const ky of c) h = (h * 31 + ky.codePointAt(0)) >>> 0;
      for(let j = 0; j < kieu.length; j++){
        const k = kieu[(h + j) % kieu.length];
        if(k.includes("$ không") && /(^| )(không|chưa)( |$)/.test(m[1])) continue;
        if(k.startsWith("Nhìn quanh") && !/^có /.test(m[1])) continue;
        const moi = k.replace("$", () => m[1]);
        if(moi.split(/\s+/).length <= 20) return moi;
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
const TEN_VE = {tinhYeu:"chuyện tình cảm", congViec:"công việc", taiChinh:"chuyện tiền bạc", banThan:"chính bạn"};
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
function hieuCauHoi(chuDeChon, cauHoi){
  const r = {chuDe:chuDeCuaLuot(chuDeChon, cauHoi), lech:"", mo:false, rong:false, gioiHan:[], tt:null};
  const q = (cauHoi || "").trim();
  if(!q) return r;
  r.tt = TRONG_TAM.find(e => e[1].test(q)) || null;
  const co = Object.keys(TU_CHU_DE).filter(m => (q.match(TU_CHU_DE[m]) || []).length);
  if(TU_CHU_DE[chuDeChon] && !co.includes(chuDeChon)){
    if(co.length === 1){ r.lech = co[0]; r.chuDe = co[0]; }
    else if(co.length > 1) r.mo = true;
  }
  r.rong = !r.tt && !co.length;
  if(/(anh|chị|em|cô|chú|ông|bà) (ấy|ta)|người ấy|người đó|sếp|đối phương|người yêu|crush/i.test(q) && /nghĩ|cảm thấy|yêu|thích|còn|quay lại|muốn gì|tình cảm của/i.test(q)) r.gioiHan.push("nguoi");
  if(/khi nào|bao giờ|ngày nào|bao lâu/i.test(q)) r.gioiHan.push("gio");
  if(/(^|\s)có .{0,40} không\??$|liệu/i.test(q)) r.gioiHan.push("cokhong");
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

function tongHop(kieu, la, chuDeChon = "tongQuan", cauHoi = "", truoc = []){
  const viTri = KIEU[kieu].viTri, vaiDs = VAI[kieu];
  const hc = hieuCauHoi(chuDeChon, cauHoi), chuDe = hc.chuDe;
  const hat = la.reduce((s,d) => s + d.id.length + (d.nguoc ? 3 : 0), chuDe.length);
  const ck = (ds, off = 0) => ds[(hat * (off + 1) + off * 7) % ds.length];
  const ds = la.map((d,i) => {
    const l = BAI.find(b => b.id === d.id), nguoc = !!d.nguoc, c = nguoc ? "nguoc" : "xuoi";
    const x = {l, nguoc, i, chuDe, vai:vaiDs[i], vi:viTri[i].ten, ...NHAN_LA[l.id][c]};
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
    const cap = NGUOC_HUONG.flatMap(([p,q]) => [[p,q],[q,p]]).find(([p,q]) => a.nhan.includes(p) && b.nhan.includes(q));
    if(cap && !noi.some(m => m.cap === cap2(a, b))) them("doiLap", `${goiLa(a)} kéo về phía ${CHU_DE_NHAN[cap[0]]}. ${goiLa(b)} kéo về phía ${CHU_DE_NHAN[cap[1]]}. ` + ck(["Bạn chưa cần chọn bên nào.","Mình để hai hướng cạnh nhau, chưa phân thắng thua.","Cả hai đều đáng nghe.","Hai điều này có lẽ cần được cân."], 8),
      `Ô ${a.vi.toLowerCase()} nghiêng về ${CHU_DE_NHAN[cap[0]]}. Ô ${b.vi.toLowerCase()} nghiêng về ${CHU_DE_NHAN[cap[1]]}. Hai việc cần cân, không lá nào thắng lá nào.`,
      `${oVi(a)}. ${oVi(b)}. Nhãn nghĩa do trang đặt.`, false, false, cap2(a, b)), noi.at(-1).nhan = true;
  });
  Object.keys(CHU_DE_NHAN).map(m => [m, ds.filter(x => x.nhan.includes(m))]).filter(e => e[1].length > 1)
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
    const a = dong[0].tinhChat, b = dong.at(-1).tinhChat, giua = dong.slice(1,-1).some(x => x.tinhChat === "k");
    const e = giua && a !== "k" && b !== "k" ? ["Lá ở đầu và lá ở cuối khá nhẹ, còn lá ở giữa nặng hơn. Chỗ giữa là chỗ bạn có thể để ý kỹ.","Ô đầu và ô cuối không thuộc nhóm nặng, ô giữa thuộc nhóm nặng."]
      : b === "h" ? ["Lá phía trước có hai mặt, nên mình để ngỏ việc nó nghiêng về phía nào.","Ô cuối mang tính hai mặt."]
      : a === "k" && b === "t" ? ["Lá đầu mang giọng nặng, lá cuối nhẹ hơn. Đó là cách các lá nằm cạnh nhau, chưa phải lời hứa chuyện sẽ nhẹ đi.","Ô đầu thuộc nhóm nặng, ô cuối thuộc nhóm nhẹ."]
      : a === "t" && b === "k" ? ["Lá đầu nhẹ, lá phía trước nặng hơn. Mình xem đó là điều để chuẩn bị, không phải điều chắc sẽ tới.","Ô đầu thuộc nhóm nhẹ, ô cuối thuộc nhóm nặng."]
      : b === "k" ? ["Lá phía trước mang giọng nặng. Mình xem đó là điều để chuẩn bị, không phải điều chắc sẽ tới.","Cả ô đầu và ô cuối thuộc nhóm nặng."]
      : ["Giọng chung của các lá khá nhẹ, nhưng nhẹ không có nghĩa là mọi việc sẽ êm.","Cả ô đầu và ô cuối thuộc nhóm nhẹ hoặc hai mặt."];
    dien = {loai: giua && a !== "k" && b !== "k" ? "giua" : b === "h" ? "h" : a === "k" && b === "t" ? "nhe-dan" : b === "k" ? "k" : "", cau:e[0], nhin:e[1], sau:"Đây là cách trang xếp loại từng lá, không phải kết luận về tương lai."};
  }
  const soNguoc = ds.filter(x => x.nguoc).length;
  const nhieuNguoc = n >= 3 && soNguoc * 2 >= n;
  const cauNguoc = ck(["Nhiều lá ở đây nằm ngược. Ngược không có nghĩa là xấu, mình đọc từng lá theo nghĩa riêng của nó.","Có khá nhiều lá nằm ngược. Mình không xem đó là điềm xấu, chỉ là mỗi lá có một cách đọc riêng."], 3);

  // ----- Easy: kể trong js/ke-chuyen.js, dùng đúng các nhận định ở trên. -----
  const {easy, dung, ket, mach} = keEasy({chuDe, ds, n, nay, chon, dap, ghi, moiNoi, cach, nhieuNguoc, hat, truoc, tim, theoViTri, keLa, goiLa, dong, dienLoai:dien?.loai || ""});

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
    : [{t:"Không có mối nối đủ căn cứ. Mỗi lá phản ánh một khía cạnh riêng, và trang không ép chúng thành một chuỗi nhân quả."}, ...noiYeu.map(m => ({t:`Trùng chủ đề. ${m.sau}`, cc:m.canCu}))]);
  if(cachList.length) muc("Chỗ trang chưa chọn được", ds.filter(x => cach[x.i]).map(x => ({t:goiLa(x), dong:[["Các hướng đọc", cach[x.i].sau], ["Giới hạn", GIOI_HAN[x.l.id][k(x)]]]})));
  muc("Giới hạn của cách đọc này", [{t:"Nguồn Waite, cách đọc hiện đại và cách TAROTÉ đọc của từng lá nằm ở từng ô, ngay phía trên."},
    {t:"Đây là một cách đọc trong nhiều cách. Trang chỉ biết lá, ô và chủ đề bạn chọn, không biết hoàn cảnh thật của bạn."},
    {t:"Lá thuận không đồng nghĩa với kết quả tốt, lá ngược không đồng nghĩa với kết quả xấu. Trang không đưa kết luận chắc chắn về tương lai."}]);
  muc("Thông điệp xuyên suốt", mach.cau.map((t, i) => ({t, cc:i === mach.cau.length - 1 ? mach.canCu.join(" ") : ""})));
  muc("Điều có thể làm", [{t:chon.viec, cc:`Lấy từ ${oVi(chon)}.`},
    chon.hoi ? {t:chon.hoi, cc:"Câu để ngẫm, đi cùng lá đó."} : null]);

  const tom = mach.tom ? [`Trọng tâm: ${mach.tom}.`] : [];

  return {phienBan:3, ban:"D2", dung, ket, mach, chuDe, tom, tomLa:ds.map(x => [x.vi, goiLa(x), cach[x.i]?.ma === "chua" ? "còn nhiều hướng đọc" : x.y]), viecTom:chon.viec, easy, deep, truyen:easy, noi:moiNoi.map(m => m.kind), cach,
    cauHoi:{lech:hc.lech, mo:hc.mo, rong:hc.rong, gioiHan:hc.gioiHan, tt:tt ? tt[0] : ""},
    chung:[], lienKet:[], mauThuan:[], canCu:{}, goiY:[`Lấy gợi ý từ ${oVi(chon)}.`, chon.viec, chon.hoi].filter(Boolean)};
}
