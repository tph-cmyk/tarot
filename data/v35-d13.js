// Đợt D1.3: lớp thêm cho 12 lá mẫu. Không sửa dữ liệu cũ, nên lượt đã lưu vẫn hiện như trước.

// Tầng 1, nghĩa cốt lõi: nói thẳng điều lá bài nói. Đây là cách đọc của TAROTÉ, chưa phải điều về người hỏi.
const LOI_LA = {
  "major-00":{x:"Bước đầu tiên khi chưa biết hết đường. Đó là sự dám thử, với hành lý nhẹ.",
              n:"Bước đi nhanh hơn sự chuẩn bị. Chỗ hở nằm ở chi tiết ngay dưới chân."},
  "major-13":{x:"Một giai đoạn khép lại để giai đoạn khác bắt đầu. Đây là chuyện đổi thay, không báo cái chết.",
              n:"Đổi thay bị hoãn. Điều đã hết vai vẫn đang được giữ."},
  "major-16":{x:"Điều tưởng vững bị đánh bật. Chỗ dựng trên nền yếu lộ ra.",
              n:"Vết nứt bị nén lại. Xáo trộn diễn ra ngầm, chưa vỡ ra ngoài."},
  "major-17":{x:"Hy vọng trở lại sau lúc khó. Sự hồi phục cần được chăm vào việc cụ thể.",
              n:"Điểm sáng bị che. Đây là lúc khó tin vào điều tốt."},
  "wands-10":{x:"Ôm quá nhiều đến mức che mất đường. Phần lớn gánh ấy vốn là việc đáng làm.",
              n:"Gánh đang được đặt bớt. Câu cần hỏi là có việc nào bị giấu vì ngại nhờ."},
  "wands-13":{x:"Tự tin ấm áp và chủ động. Đó là vẻ của người làm điều mình thích một cách thoải mái.",
              n:"Niềm tin vào mình bị lệch. Chưa rõ là yếu đi hay lệch sang hướng khác."},
  "cups-05":{x:"Tiếc phần đã đổ, trong khi vẫn còn phần đứng nguyên sau lưng.",
             n:"Nỗi tiếc dịu xuống. Mắt bắt đầu quay về phần còn lại."},
  "cups-12":{x:"Một lời ngỏ hoặc đề nghị đang tới, nhẹ nhàng và không ép.",
             n:"Lời đẹp chưa đi cùng việc làm. Cảm hứng đang quyết thay cho sự kiểm chứng."},
  "swords-08":{x:"Thấy bị bó, dù vòng kiếm chưa khép kín. Không nhìn thấy lối là một phần của thế kẹt.",
               n:"Thế bó đang chuyển. Chưa rõ sẽ dễ thở hơn hay chông chênh hơn."},
  "swords-11":{x:"Muốn biết cho rõ, bằng cách hỏi và quan sát, cảnh giác trước khi ra tay.",
               n:"Nghĩ và nói chạy trước thông tin. Sự cảnh giác dễ thành soi xét."},
  "pents-04":{x:"Giữ chặt điều mình có. Cái giá là khó đón thêm hay di chuyển.",
              n:"Cách giữ đang đổi. Chưa rõ là nới ra, hao đi hay siết thêm."},
  "pents-14":{x:"Nền đã dựng được và đủ sức quản. Đó là tiền, việc và nguồn lực đang nằm trong tay.",
              n:"Tiền và quyền quyết lấn sang phần khác. Cách quản dễ cứng lại."}
};

// Áp vào người hỏi: chỉ thay những câu chung chung (lá nào dùng cũng được) hoặc rào đón hai lần.
// Khóa: lá, chiều, chủ đề. Số 0 là hiện tại, 1 là đã qua, 2 là phía trước.
const AP_DUNG = {
  "wands-10|n|congViec|0":"Bạn có vẻ đang bớt việc, mà phần còn ôm thì chưa nói với ai.",
  "wands-13|n|tinhYeu|0":"Bạn có vẻ đang bớt dám thể hiện mình trước người mình mến.",
  "wands-13|n|tinhYeu|1":"Trước đó, có thể sự chủ động trong tình cảm của bạn từng bị chùn lại.",
  "wands-13|n|tinhYeu|2":"Phía trước, việc bạn dám mở lời hay không có thể còn thay đổi.",
  "wands-13|n|congViec|0":"Bạn có vẻ đang ngập ngừng khi cần đứng ra hay lên tiếng ở chỗ làm.",
  "wands-13|n|congViec|1":"Ở đoạn trước, có thể bạn từng lùi lại dù việc ấy bạn làm được.",
  "wands-13|n|congViec|2":"Phía trước, tiếng nói của bạn trong nhóm có thể còn lúc rõ lúc nhỏ.",
  "wands-13|n|taiChinh|0":"Bạn có vẻ đang ngại nói ra mức mình thấy xứng đáng.",
  "wands-13|n|taiChinh|1":"Có thể trước đó bạn đã từng nhận mức thấp vì chưa dám đòi.",
  "wands-13|n|taiChinh|2":"Mức bạn dám đề nghị cho công sức mình có thể còn lên xuống.",
  "wands-13|n|banThan|0":"Bạn có vẻ đang khó thấy mình sáng như trước.",
  "wands-13|n|banThan|1":"Trước đây, có thể điều bạn thích làm từng bị chính bạn gạt đi.",
  "wands-13|n|banThan|2":"Sự dám thể hiện mình có thể còn chao, chưa rõ nghiêng về đâu.",
  "swords-11|x|tinhYeu|1":"Trước đó, có thể bạn đã hỏi thẳng một điều để khỏi phải đoán.",
  "swords-11|x|banThan|1":"Trước đây, có thể bạn từng để ý xem vì sao mình nghĩ như vậy.",
  "swords-08|n|congViec|1":"Ở đoạn trước, có thể có một ràng buộc khiến bạn không dám thử cách khác.",
  "swords-08|n|tinhYeu|1":"Trước đó, có thể có một lời bạn giữ lại vì sợ hậu quả.",
  "swords-08|n|banThan|1":"Trước đây, có thể một niềm tin kiểu mình không làm được đã giữ bạn lại.",
  "pents-04|n|tinhYeu|1":"Trước đó, có thể bạn từng che chắn lòng mình theo một cách khác.",
  "pents-04|n|tinhYeu|2":"Phía trước, mức bạn chịu mở lòng có thể còn đổi, tùy bạn chọn.",
  "pents-04|n|congViec|1":"Ở đoạn trước, có thể bạn từng ôm phần việc của mình theo cách khác.",
  "pents-04|n|congViec|2":"Việc bạn chịu chia phần mình đang nắm có thể còn thay đổi.",
  "pents-04|n|taiChinh|2":"Mức chi và mức giữ có thể lộ rõ khi bạn ghi lại vài tuần.",
  "pents-04|n|banThan|2":"Bạn có thể nhẹ hơn khi biết thứ nào còn đáng ôm.",
  "cups-05|x|congViec|1":"Ở đoạn trước, có thể một việc bạn dồn sức đã đổ dở.",
  "major-00|n|banThan|2":"Điều bạn cười cho qua có thể quay lại đòi được nhìn kỹ.",
  "major-00|x|banThan|2":"Phía trước có thể là một việc bạn chưa từng nghĩ mình dám thử.",
  "major-13|n|banThan|2":"Cảm giác dậm chân có thể còn đó khi điều cũ chưa được buông."
};

// Audit nét dùng để nối lá. du: có lời Waite hoặc chi tiết tranh khớp trực tiếp. Chưa đủ thì không nối tự động.
// Việc gom thành "nét" và gọi hai nét là ngược nhau luôn là diễn giải riêng của TAROTÉ.
const DAC_DIEM = {
  "major-00":{x:{du:true, hinh:"Người đứng sát mép vực, đang giữa bước.", sach:"Waite tả người sẵn lòng bước."},
              n:{du:false, hinh:"", sach:"Waite ghi lơ là, thờ ơ. Không nói đi nhanh."}},
  "major-13":{x:{du:true, hinh:"Kỵ sĩ đi qua, vua đã ngã.", sach:"Waite ghi kết thúc."},
              n:{du:true, hinh:"", sach:"Waite ghi ì trệ cho lá ngược."}},
  "major-16":{x:{du:true, hinh:"Sét đánh bật vương miện, hai người rơi.", sach:"Waite ghi tai ương, đổ nát."},
              n:{du:false, hinh:"", sach:"Waite ghi bị đè nén. Không nói đang cố giữ."}},
  "major-17":{x:{du:true, hinh:"Nước được rót tưới đất và hồ.", sach:"Waite ghi thêm cách đọc hy vọng."},
              n:{du:false, hinh:"", sach:"Waite ghi kiêu ngạo, bất lực. Không nói nản lòng."}},
  "wands-10":{x:{du:true, hinh:"Mười gậy ôm chụm, lưng gập.", sach:"Waite ghi sự đè nặng."},
              n:{du:false, hinh:"", sach:"Waite ghi trái ngang, mưu mô. Không nói đặt bớt."}},
  "wands-13":{x:{du:true, hinh:"Ngồi mở người, có sư tử và hướng dương.", sach:"Waite ghi thân thiện, đáng trọng."},
              n:{du:false, hinh:"", sach:"Waite không nói về sự tự tin."}},
  "cups-05":{x:{du:true, hinh:"Ba cốc đổ, người cúi đầu.", sach:"Waite ghi mất mát."},
             n:{du:false, hinh:"", sach:"Waite ghi trở về. Không nói nỗi buồn dịu."}},
  "cups-12":{x:{du:true, hinh:"Cốc được đưa ra phía trước.", sach:"Waite ghi lời mời, đề nghị."},
             n:{du:false, hinh:"", sach:"Waite ghi mánh khóe, hai mặt. Không nói quyết vội."}},
  "swords-08":{x:{du:true, hinh:"Người bị quấn dải, bịt mắt, kiếm quanh.", sach:"Waite ghi sức bị trói."},
               n:{du:false, hinh:"", sach:"Waite ghi bất an. Không nói thế bó được gỡ."}},
  "swords-11":{x:{du:true, hinh:"Giữ kiếm, đầu ngoái nhìn.", sach:"Waite ghi dò xét, xem xét."},
               n:{du:true, hinh:"", sach:"Waite ghi chưa chuẩn bị."}},
  "pents-04":{x:{du:true, hinh:"Hai tay ôm đồng tiền, chân đạp hai đồng.", sach:"Waite ghi giữ lấy điều đã có."},
              n:{du:false, hinh:"", sach:"Trang chưa gán nét vì còn nhiều hướng đọc."}},
  "pents-14":{x:{du:true, hinh:"Ngai đầu bò, thành quách phía sau.", sach:"Waite ghi năng lực kinh doanh, thành công."},
              n:{du:false, hinh:"", sach:"Waite ghi thói xấu, tha hóa. Không nói giữ chặt."}}
};

// Đối lập: nói rõ hai lá ngược nhau ở điểm nào.
const DIEM_DOI = {
  "giu|doi":"Chỗ ngược nhau là một bên muốn giữ, một bên khép lại.",
  "giu|mo":"Chỗ ngược nhau là giữ cái đang có hay bước ra thử.",
  "voi|kiem":"Chỗ ngược nhau là đi ngay hay hỏi trước.",
  "voi|vung":"Chỗ ngược nhau là quyết theo đà hay dựa vào nền đã có.",
  "nang|nhe":"Chỗ ngược nhau là một bên còn bị đè, một bên đã thấy dễ thở.",
  "xuong|nhe":"Chỗ ngược nhau là nhìn vào phần đã mất hay điều còn trông được.",
  "xuong|vung":"Chỗ ngược nhau là một bên đang hụt, một bên còn đứng chắc.",
  "doi|vung":"Chỗ ngược nhau là một bên đổi, một bên muốn bền."
};

// Bổ sung: nói rõ lá này thêm gì cho lá kia. Khóa là câu nối gốc trong HINH_NOI.
const BO_SUNG = {
  "Việc đi hỏi cho rõ có thể là một lối ra khỏi thế bí.":"{0} cho thấy chỗ kẹt vì không nhìn thấy. {1} thêm đúng thứ đang thiếu là đi hỏi.",
  "Nghĩ nhiều mà chưa kiểm thì hàng rào có thể dày thêm.":"{0} nói về thế bị bó. {1} chỉ ra một thứ có thể bó thêm là điều đoán chưa kiểm.",
  "Một lá bước ra, một lá khép lại. Có thể cần khép một điều trước khi mở điều khác.":"{0} nói về bước mới. {1} thêm phần còn thiếu, đó là điều cần khép lại.",
  "Một lá nói điều đổ xuống, một lá nói điều hồi lại. Hai lá cùng đứng được trong một câu chuyện, không hứa trước kết cục.":"{0} nói điều gì không còn đứng được. {1} thêm điều còn chăm lại được sau đó.",
  "Lời nghe hay mà chưa rõ thì cứ nhẹ nhàng hỏi thêm.":"{0} đưa ra một lời chưa rõ. {1} thêm cách đáp là hỏi cho đủ."
};
