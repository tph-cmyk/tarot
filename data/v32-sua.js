// Đợt C. Lớp phủ nạp sau cùng, không sửa file cũ.
// 1) Câu "đoạn trước" viết lại: không bịa chuyện cụ thể, không nối nhân quả với lá khác.
// 2) Câu "ở thời điểm này" bớt khẳng định. 3) Lời khuyên quá chung được viết lại cho đúng lá và chủ đề.
(function(){
  const CHU_DE = ["tinhYeu","congViec","taiChinh","banThan"];
  const QUA = {
    "major-00": {
      x:["Trước đó, có thể bạn đã có lúc mở lòng nhẹ nhàng, chưa tính trước.","Ở đoạn trước, bạn có thể đã nhận một việc mới với tâm thế thử xem.","Có thể trước đó đã có một lần bạn thử cách mới với tiền.","Trước đây, bạn có thể đã có lúc bước ra khỏi vùng quen một chút."],
      n:["Trước đó, có thể có lúc bạn quyết nhanh theo cảm giác.","Ở đoạn trước, việc có thể đã bắt đầu khi thông tin chưa đủ.","Có thể trước đó đã có lúc chi theo hứng nhiều hơn tính toán.","Trước đây, có thể bạn đã bỏ lửng một điều mà vẫn nhớ tới."]},
    "major-13": {
      x:["Trước đó, có thể một phần của chuyện tình cảm đã khép lại.","Ở đoạn trước, có thể một chặng việc đã đi hết.","Có thể trước đó một nếp thu chi đã dừng hoặc đổi.","Trước đây, bạn có thể đã rời một hình ảnh cũ về mình."],
      n:["Trước đó, một chuyện cũ có thể chưa được khép hẳn.","Ở đoạn trước, có thể có một thay đổi được nhắc tới mà chưa làm.","Có thể trước đó một khoản hay một nếp cũ đã được giữ lâu hơn cần.","Trước đây, bạn có thể đã nhiều lần nghĩ tới việc đổi mà chưa đổi."]},
    "major-16": {
      x:["Trước đó, có thể từng có một chỗ chưa vững trong chuyện tình cảm.","Ở đoạn trước, có thể một chỗ yếu trong cách làm đã lộ ra.","Có thể trước đó từng có một biến động nhỏ về tiền.","Trước đây, có thể có lúc một niềm tin về mình bị lung lay."],
      n:["Trước đó, có thể từng có điều khó chịu được nén lại.","Ở đoạn trước, có thể có một sự cố nhỏ được xử lý tạm.","Có thể trước đó một chỗ trong chuyện tiền đã được để lại sau.","Trước đây, bạn có thể đã gồng qua một quãng khá dài."]},
    "major-17": {
      x:["Trước đó, có thể có một quãng dịu trong lòng bạn.","Ở đoạn trước, có thể bạn đã có một niềm tin vào việc mình làm.","Có thể trước đó đã có lúc bạn nhìn xa hơn chuyện đủ thiếu.","Trước đây, có thể bạn đã có lúc hồi lại sau một quãng mệt."],
      n:["Trước đó, một nỗi thất vọng có thể vẫn còn dư âm.","Ở đoạn trước, có thể có thời gian công sức ít được nhìn thấy.","Có thể trước đó một mục tiêu về tiền đã được đặt ra rồi lùi lại.","Trước đây, có thể có một giai đoạn mệt chưa qua hẳn."]},
    "wands-10": {
      x:["Trước đó, có thể bạn đã quen lo cho người khác nhiều hơn cho mình.","Ở đoạn trước, khối việc có thể đã dày lên từng chút một.","Có thể trước đó các khoản phải lo đã tích dần.","Trước đây, có thể có thời bạn phải mạnh mẽ cho nhiều người."],
      n:["Trước đó, bạn có thể đã thử đặt bớt gánh xuống.","Ở đoạn trước, có thể có một phần việc được giao lại chưa trọn.","Có thể trước đó bạn đã thử xin giãn hoặc chia một khoản.","Trước đây, có thể bạn đã có lúc dám nghỉ một chút."]},
    "wands-13": {
      x:["Trước đó, sự ấm áp của bạn có thể đã được người khác để ý.","Ở đoạn trước, có thể bạn đã đứng ra nhận một việc.","Có thể trước đó bạn đã có lần nói rõ giá trị công việc của mình.","Trước đây, có thể bạn đã có lúc thấy mình sáng và tự tin."],
      n:["Trước đó, sự tự tin của bạn có thể từng lên xuống.","Ở đoạn trước, cách bạn thể hiện mình trong việc có thể từng đổi.","Có thể trước đó cách bạn nhìn giá trị của mình đã lên xuống.","Trước đây, mức tự tin của bạn có thể từng lên xuống."]},
    "cups-05": {
      x:["Trước đó, có thể có một mất mát trong tình cảm chưa nguôi hẳn.","Ở đoạn trước, có thể có một điều không thành như mong.","Có thể trước đó đã có một quyết định về tiền mà bạn còn tiếc.","Trước đây, có thể có một mất mát bạn vẫn mang theo."],
      n:["Trước đó, có thể có một nỗi buồn đã bắt đầu dịu.","Ở đoạn trước, có thể có một chuyện không thành đã được nhìn lại.","Có thể trước đó bạn đã bù lại được một chỗ hụt.","Trước đây, có thể có một quãng nguôi ngoai."]},
    "cups-12": {
      x:["Trước đó, có thể có một lời mời hoặc lời ngỏ nhẹ.","Ở đoạn trước, có thể có một lời đề nghị liên quan tới việc.","Có thể trước đó đã có một lời đề nghị liên quan đến tiền.","Trước đây, có thể có một cảm hứng bạn muốn đi theo."],
      n:["Trước đó, có thể có một lời nói chưa đi cùng việc làm.","Ở đoạn trước, có thể có một ý hay chưa ai nhận phần làm.","Có thể trước đó đã có một đề nghị nghe hay mà chưa rõ điều kiện.","Trước đây, có thể có một dự định bắt đầu bằng hứng rồi chững lại."]},
    "swords-08": {
      x:["Trước đó, có thể có điều bạn muốn nói mà chưa nói ra.","Ở đoạn trước, có thể có lúc bạn thấy mình bị ràng buộc.","Có thể trước đó đã có lúc chuyện tiền làm bạn thấy bó.","Trước đây, có thể có lúc bạn tự thấy mình không được phép."],
      n:["Trước đó, có thể có một điều khó nói.","Ở đoạn trước, có thể có một vướng mắc trong việc.","Có thể trước đó đã có một thế bí về tiền.","Trước đây, có thể có một điều đang bó bạn."]},
    "swords-11": {
      x:["Trước đó, có thể có một câu hỏi thẳng.","Ở đoạn trước, có thể có thời bạn chịu tìm hiểu kỹ.","Có thể trước đó đã có lúc bạn so sánh kỹ trước khi quyết.","Trước đây, có thể có một câu hỏi về chính mình."],
      n:["Trước đó, có thể có một lời nói vội còn dư âm.","Ở đoạn trước, có thể có thông tin được chuyển đi khi chưa kiểm.","Có thể trước đó đã có lúc quyết theo tin chưa rõ.","Trước đây, có thể có lúc bạn tự trách vì một lời nói."]},
    "pents-04": {
      x:["Trước đó, có thể bạn đã quen giữ lòng mình kỹ.","Ở đoạn trước, có thể có thói quen giữ chắc phần của mình.","Có thể trước đó có một thời bạn dè sẻn với tiền.","Trước đây, có thể có lúc bạn thủ thế trước điều mới."],
      n:["Trước đó, cách bạn giữ lòng mình có thể đã khác.","Ở đoạn trước, cách bạn nắm phần việc có thể đã khác.","Có thể trước đó cách bạn giữ và chi tiền đã khác.","Trước đây, cách bạn giữ điều của mình có thể đã khác."]},
    "pents-14": {
      x:["Trước đó, có thể có một nền được dựng dần bằng việc cụ thể.","Ở đoạn trước, có thể có một chặng công sức được tích lại.","Có thể trước đó có một thời tích góp đều.","Trước đây, có thể có một chặng bạn tự lo cho mình."],
      n:["Trước đó, việc và tiền có thể đã chiếm nhiều chỗ trong tình cảm.","Ở đoạn trước, có thể có một đợt chạy theo chỉ tiêu.","Có thể trước đó bạn đã có lúc chạy theo lợi nhiều hơn mức cần.","Trước đây, có thể có lúc bạn đo mình bằng thứ đếm được."]}
  };
  // Lời khuyên viết lại: gắn với hình của lá và chủ đề, không dùng được cho mọi người.
  const KHUYEN = {
    "major-16": {x:{banThan:"Giữ lại điều bạn thấy còn đúng, và xem điều nào đang tốn sức chống đỡ."}},
    "major-17": {x:{tinhYeu:"Cứ chân thành, không cần tô vẽ, và cho mình thời gian.", taiChinh:"Đặt tên cho một mục tiêu tiền bạn thật sự muốn, rồi để dành đều cho nó.", banThan:"Gọi tên điều bạn mong ở chính mình, và ghi một việc để chăm nó."}},
    "wands-13": {n:{tinhYeu:"Nói với một người bạn tin điều đang làm bạn thấy chưa vững.", congViec:"Viết ra điều khiến bạn chao đi trong việc, rồi chọn một việc nhỏ làm lại nhịp vững.", taiChinh:"Viết ra con số bạn thấy mình xứng, và điều làm bạn nghi con số đó.", banThan:"Viết ra điều đang làm bạn chao đi, rồi ghi một việc nhỏ làm lại cảm giác vững."}},
    "swords-08": {n:{banThan:"Chọn một điều từng thấy bó, nới nó một chút rồi để ý lòng mình."}},
    "swords-11": {x:{banThan:"Viết ra một câu hỏi bạn hay hỏi mình, rồi tìm một nguồn để trả lời nó."}},
    "pents-04": {x:{tinhYeu:"Chọn một điều bạn hay giữ kín, và chia sẻ nó với một người đáng tin."}}
  };
  const VIEC = {
    "major-17": {x:"Gọi tên điều bạn đang hy vọng, rồi ghi hai việc cụ thể nuôi nó."},
    "wands-13": {n:"Viết ra điều đang làm bạn chao đi, rồi chọn một việc nhỏ làm lại cảm giác vững."},
    "swords-08": {x:"Viết điều đang chặn bạn, rồi gạch dưới phần bạn mới đoán mà chưa hỏi."},
    "swords-11": {x:"Đặt ba câu hỏi rõ và ghi lại câu trả lời kèm nguồn."}
  };
  // Câu "ở thời điểm này" cần viết lại vì khẳng định hoặc gợi ý ngầm.
  const NAY = {
    "wands-10": {n:{congViec:"Bạn có vẻ đang bớt gánh, và cũng có thể đang chưa nói hết với ai."}},
    "cups-12": {n:{tinhYeu:"Lời có thể đang đẹp hơn việc làm. Nếu bạn cũng thấy vậy, đó là điều đáng để ý."}}
  };
  const TRUNG_LAP = {
    "wands-13": {n:{
      tinhYeu:["Ngọn lửa trong bạn có vẻ đang chao, còn lý do thì lá chưa nói.", null, "Cách bạn thấy mình trong chuyện tình cảm có thể còn đổi, chưa rõ hướng nào."],
      congViec:["Cách bạn có mặt trong việc có vẻ đang đổi, chưa rõ hướng nào.", null, "Vị thế của bạn trong việc có thể còn dịch chuyển, chưa rõ hướng."],
      taiChinh:["Cách bạn nhìn giá trị của mình có vẻ đang chao, chưa rõ vì sao.", null, "Cách bạn nhìn giá trị của mình có thể còn đổi, chưa rõ theo hướng nào."],
      banThan:["Sự tự tin của bạn có vẻ đang lên xuống, lá chưa nói vì đâu.", null, "Sự tự tin có thể còn lên xuống, chưa rõ hướng."]}},
    "swords-08": {n:{
      tinhYeu:[null, null, "Chuyện chưa nói được có thể thoáng ra, hoặc cần bạn đi chậm thêm."],
      congViec:[null, null, "Đường trong việc có thể rộng ra, hoặc vẫn còn đoạn khó. Lá chưa nói rõ."],
      taiChinh:[null, null, "Thế bí về tiền có thể nhẹ đi, hoặc vẫn còn đó. Chưa rõ hướng."],
      banThan:[null, null, "Cảm giác bó có thể nhẹ đi, hoặc còn ở lại. Chưa rõ hướng."]}}
  };
  if(typeof KE !== "undefined"){
    for(const id in QUA) for(const c of ["x","n"]) CHU_DE.forEach((t,i) => { if(KE[id]?.[c]?.[t]) KE[id][c][t][1] = QUA[id][c][i]; });
    for(const id in KE) for(const c of ["x","n"]) for(const t of CHU_DE){
      const g = KE[id]?.[c]?.[t]; if(g && g[0]) g[0] = g[0].replace(/^Bạn đang /, "Bạn có vẻ đang ");
    }
    for(const id in TRUNG_LAP) for(const c in TRUNG_LAP[id]) for(const t in TRUNG_LAP[id][c]) TRUNG_LAP[id][c][t].forEach((s, i) => { if(s) KE[id][c][t][i] = s; });
    for(const id in NAY) for(const c in NAY[id]) for(const t in NAY[id][c]) KE[id][c][t][0] = NAY[id][c][t];
  }
  if(typeof CHU_DE_LA !== "undefined")
    for(const id in KHUYEN) for(const c in KHUYEN[id]) for(const t in KHUYEN[id][c]) CHU_DE_LA[id][c][t][5] = KHUYEN[id][c][t];
  if(typeof MAU_LA !== "undefined")
    for(const id in MAU_LA) if(MAU_LA[id].waite?.ghi) MAU_LA[id].waite.ghi = MAU_LA[id].waite.ghi.replace(/cách đọc phổ biến( ngày nay)?/g, "cách đọc hiện đại");
  if(typeof MAU_LA !== "undefined")
    for(const id in VIEC) for(const c in VIEC[id]) MAU_LA[id][c].viec = VIEC[id][c];
})();
