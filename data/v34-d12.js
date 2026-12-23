// Đợt D1.2: dữ liệu để tổng hợp cả lượt trải. Lớp thêm, chỉ cho 12 lá mẫu, không sửa dữ liệu cũ.
// Mỗi lá, mỗi chiều có một "nét". Nét là nhận định của TAROTÉ, không phải trích từ sách.
const NET_LA = {
  "major-00":{x:"mo", n:"voi"}, "major-13":{x:"doi", n:"giu"}, "major-16":{x:"doi", n:"giu"}, "major-17":{x:"nhe", n:"xuong"},
  "wands-10":{x:"nang", n:"nhe"}, "wands-13":{x:"vung", n:"xuong"}, "cups-05":{x:"xuong", n:"nhe"}, "cups-12":{x:"mo", n:"voi"},
  "swords-08":{x:"nang", n:"nhe"}, "swords-11":{x:"kiem", n:"voi"}, "pents-04":{x:"giu", n:""}, "pents-14":{x:"vung", n:"giu"}
};

// Mỗi nét: tên gọi, và điều đáng ngẫm theo từng chủ đề.
const NET = {
  giu:{ten:"việc giữ chặt", ngam:{
    tinhYeu:"Đáng ngẫm là điều bạn giữ để được yên đang chắn mất điều gì.",
    congViec:"Đáng ngẫm là phần nào cần giữ thật, phần nào giữ chỉ vì quen.",
    taiChinh:"Đáng ngẫm là khoản nào giữ vì cần, khoản nào giữ vì sợ.",
    banThan:"Đáng ngẫm là nếp nào còn đỡ bạn, nếp nào chỉ giữ bạn đứng yên."}},
  doi:{ten:"một sự đổi khác", ngam:{
    tinhYeu:"Đáng ngẫm là điều gì đã thôi đúng, kể cả khi bạn còn quý nó.",
    congViec:"Đáng ngẫm là phần nào của cách làm cũ không cần mang sang.",
    taiChinh:"Đáng ngẫm là thói quen tiền nào đã làm xong phần của nó.",
    banThan:"Đáng ngẫm là bạn đang tiếc điều cũ, hay tiếc con người mình từng là."}},
  mo:{ten:"một điều mới đang mở", ngam:{
    tinhYeu:"Đáng ngẫm là bạn muốn biết gì trước khi để mình đi xa hơn.",
    congViec:"Đáng ngẫm là bước thử nào đủ nhỏ để làm được ngay.",
    taiChinh:"Đáng ngẫm là mức nào bạn chịu được nếu lần thử không như ý.",
    banThan:"Đáng ngẫm là điều gì bạn đang chờ giỏi rồi mới dám làm."}},
  voi:{ten:"chuyện đi nhanh hơn điều đã biết", ngam:{
    tinhYeu:"Đáng ngẫm là điều nào bạn đã thấy, điều nào mới chỉ đang mong.",
    congViec:"Đáng ngẫm là mảnh nào bạn đang đoán thay vì kiểm.",
    taiChinh:"Đáng ngẫm là điều gì đang thúc bạn quyết trước khi đọc kỹ.",
    banThan:"Đáng ngẫm là cảm xúc nào đang đi trước sự hiểu của bạn."}},
  kiem:{ten:"việc hỏi cho rõ", ngam:{
    tinhYeu:"Đáng ngẫm là câu nào bạn muốn hỏi thẳng mà còn đang tự đoán.",
    congViec:"Đáng ngẫm là câu trả lời nào sẽ gỡ được nhiều thứ nhất.",
    taiChinh:"Đáng ngẫm là con số nào bạn mới nghe mà chưa thấy trên giấy.",
    banThan:"Đáng ngẫm là câu hỏi nào bạn cứ lảng đi khi tự nói với mình."}},
  nang:{ten:"cảm giác bị đè hoặc bị bó", ngam:{
    tinhYeu:"Đáng ngẫm là phần nào bạn đang một mình chịu mà chưa nói ra.",
    congViec:"Đáng ngẫm là ràng buộc nào có thật, ràng buộc nào chưa ai xác nhận.",
    taiChinh:"Đáng ngẫm là khoản nào còn bàn lại được thay vì gồng tiếp.",
    banThan:"Đáng ngẫm là giới hạn nào do chính bạn đặt ra."}},
  xuong:{ten:"lúc xuống sức hoặc buồn", ngam:{
    tinhYeu:"Đáng ngẫm là bạn cần được đỡ thế nào trước khi đòi mình vui lại.",
    congViec:"Đáng ngẫm là điều gì vẫn làm được, kể cả khi đã hết hứng.",
    taiChinh:"Đáng ngẫm là bạn còn gì trong tay, bên cạnh điều đang tiếc.",
    banThan:"Đáng ngẫm là điều gì vẫn ở lại với bạn lúc này."}},
  nhe:{ten:"sự nhẹ dần và gượng lại", ngam:{
    tinhYeu:"Đáng ngẫm là điều gì khiến bạn dám mở lòng thêm một chút.",
    congViec:"Đáng ngẫm là điều gì nên giữ để đà này không mất.",
    taiChinh:"Đáng ngẫm là bước nào đủ nhỏ để bạn giữ đều được lâu.",
    banThan:"Đáng ngẫm là điều gì đang giúp bạn hồi lại, để chăm nó."}},
  vung:{ten:"một chỗ đứng khá vững", ngam:{
    tinhYeu:"Đáng ngẫm là sự vững của bạn đang chừa chỗ cho người mình thương ra sao.",
    congViec:"Đáng ngẫm là nền đang có nên được dùng cho việc gì.",
    taiChinh:"Đáng ngẫm là những gì bạn có đang phục vụ điều gì.",
    banThan:"Đáng ngẫm là bạn đang nuôi điều gì bằng sự vững ấy."}}
};

// Cặp nét kéo ngược nhau: điều đáng cân theo chủ đề.
const NET_DOI = {
  "giu|doi":{tinhYeu:"Câu hỏi thật là bạn giữ điều đang có, hay giữ hình ảnh cũ về nó.",
    congViec:"Nên tách phần còn dùng được khỏi phần chỉ được giữ vì quen.",
    taiChinh:"Nên tách thứ cần giữ cho an toàn khỏi thứ giữ vì tiếc.",
    banThan:"Giữ và đổi không loại nhau, nhưng cần biết mình giữ phần nào."},
  "giu|mo":{tinhYeu:"Điều đáng cân là mở thêm bao nhiêu mà bạn vẫn thấy yên.",
    congViec:"Thử điều mới trên một phần nhỏ thì chưa cần buông phần chính.",
    taiChinh:"Tách số dùng để thử khỏi số cần giữ, rồi mới tính tiếp.",
    banThan:"Điều đáng cân là an toàn đến đâu thì bắt đầu thành đứng yên."},
  "voi|kiem":{tinhYeu:"Trước khi tin vào điều mình đoán, một câu hỏi thẳng rất đáng.",
    congViec:"Chậm một nhịp để kiểm dữ kiện thường đỡ nhiều lần sửa.",
    taiChinh:"Đọc điều khoản trước khi trả tiền là bước không nên bỏ.",
    banThan:"Nghĩ nhanh không sai, nhưng điều chưa kiểm vẫn chỉ là đoán."},
  "voi|vung":{tinhYeu:"Sự vững có thể giúp cảm xúc đi chậm lại mà không tắt.",
    congViec:"Đã có nền sẵn thì càng không cần quyết vội.",
    taiChinh:"Nền đang có đáng được giữ khỏi một lần quyết theo hứng.",
    banThan:"Điều đã vững trong bạn làm được chỗ tựa cho điều còn mới."},
  "nang|nhe":{tinhYeu:"Đáng nhìn xem điều gì làm lòng nhẹ đi, để bạn giữ lấy nó.",
    congViec:"Cách nào đã gỡ được một phần thì nên thử cho phần còn lại.",
    taiChinh:"Gỡ được một khoản cho thấy các khoản khác cũng đáng xem lại.",
    banThan:"Chỗ đã nới ra cho thấy chỗ còn bó chưa chắc là cố định."},
  "xuong|nhe":{tinhYeu:"Buồn và hy vọng đi cùng nhau được, không cần chọn một.",
    congViec:"Không cần hết nản mới làm được một bước nhỏ.",
    taiChinh:"Tiếc điều đã qua và gây lại từ đầu đi cùng nhau được.",
    banThan:"Hồi lại không theo đường thẳng, lúc lên lúc xuống là chuyện thường."},
  "xuong|vung":{tinhYeu:"Phần vững trong bạn đỡ được phần đang buồn.",
    congViec:"Việc bạn đã làm được vẫn còn đó, kể cả lúc nản.",
    taiChinh:"Nên đếm những gì còn chắc trước khi nghĩ tới điều đã mất.",
    banThan:"Tự tin xuống không xóa điều bạn đã dựng được."},
  "doi|vung":{tinhYeu:"Đổi khác không nhất thiết làm bạn mất chỗ dựa.",
    congViec:"Nền sẵn có là thứ nên mang theo khi cách làm thay đổi.",
    taiChinh:"Khi có thay đổi, phần đang chắc nên được tách ra giữ riêng.",
    banThan:"Bạn đổi được mà vẫn giữ điều làm mình đứng vững."}
};

// Chuyển từ nét này sang nét kia được coi là một diễn biến đáng kể, khi nằm ở phía đã qua và phía trước.
const NET_CHUYEN = ["nang>nhe","xuong>nhe","xuong>vung","giu>doi","doi>mo","doi>nhe","nang>kiem","nhe>vung","mo>vung","voi>kiem"];

// Họ nét: ba phía lớn. Hai lá cùng họ nhưng khác nét thì chỉ nói là nghiêng cùng một phía.
const HO_NET = {giu:"tai", xuong:"tai", nang:"tai", nhe:"sang", vung:"sang", mo:"sang", doi:"dong", voi:"dong", kiem:"dong"};
const HO = {
  tai:{ten:"phía thu vào và nặng nề", ngam:{
    tinhYeu:"Đáng ngẫm là bạn đã tự gánh bao nhiêu trước khi nói với ai.",
    congViec:"Đáng ngẫm là phần nặng nào có thể chia bớt.",
    taiChinh:"Đáng ngẫm là khoản nào đang đè lên bạn nhiều hơn mức cần.",
    banThan:"Đáng ngẫm là bạn đang thu mình lại để giữ điều gì."}},
  sang:{ten:"phía sáng và mở ra", ngam:{
    tinhYeu:"Đáng ngẫm là điều gì khiến bạn thấy đủ yên để tiến thêm.",
    congViec:"Đáng ngẫm là đà đang có nên được dùng cho việc gì.",
    taiChinh:"Đáng ngẫm là nền đang tốt lên nên được dùng thế nào.",
    banThan:"Đáng ngẫm là điều gì đang mở ra mà bạn chưa gọi tên."}},
  dong:{ten:"phía chuyển động", ngam:{
    tinhYeu:"Đáng ngẫm là điều gì đang chuyển mà bạn chưa kịp hỏi.",
    congViec:"Đáng ngẫm là điều gì đang đổi và cần được kiểm.",
    taiChinh:"Đáng ngẫm là biến động nào cần đọc kỹ trước khi quyết.",
    banThan:"Đáng ngẫm là điều gì đang đổi trong bạn và cần hiểu thêm."}}
};
