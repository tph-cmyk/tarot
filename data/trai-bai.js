// Các kiểu trải bài. Mỗi vị trí: tên, câu hỏi, ý nghĩa.
// o = [cột, hàng] của lá trên bàn trải.
const KIEU = {
  mot: {ten:"Một lá", moTa:"Một góc nhìn nhanh cho một câu hỏi.", cot:1, viTri:[
    {ten:"Thông điệp", hoi:"Điều gì đáng để ý lúc này?", y:"Gợi ý chính cho câu hỏi của bạn.", o:[1,1]}
  ]},
  ba: {ten:"Ba lá", moTa:"Nhìn chuyện theo dòng đã qua, hiện tại và bước tiếp.", cot:3, viTri:[
    {ten:"Điều đã qua", hoi:"Chuyện gì còn đang ảnh hưởng đến bạn?", y:"Gốc rễ và kinh nghiệm bạn mang theo.", o:[1,1]},
    {ten:"Hiện tại", hoi:"Bạn đang đứng ở đâu?", y:"Tình hình và tâm thế lúc này.", o:[2,1]},
    {ten:"Bước tiếp", hoi:"Nếu đi tiếp, nên chú ý điều gì?", y:"Hướng có thể mở ra, bạn vẫn đổi được.", o:[3,1]}
  ]},
  nam: {ten:"Năm lá", moTa:"Gỡ một vấn đề: vướng ở đâu và làm gì.", cot:3, viTri:[
    {ten:"Hiện tại", hoi:"Chuyện đang diễn ra thế nào?", y:"Trọng tâm của vấn đề.", o:[2,2]},
    {ten:"Trở ngại", hoi:"Điều gì đang cản bạn?", y:"Chỗ vướng cần nhìn thẳng.", o:[3,2]},
    {ten:"Nguyên nhân", hoi:"Chuyện này bắt đầu từ đâu?", y:"Yếu tố nằm bên dưới.", o:[1,2]},
    {ten:"Lời khuyên", hoi:"Bạn có thể làm gì?", y:"Cách tiếp cận trong tầm tay bạn.", o:[2,1]},
    {ten:"Hướng có thể đi", hoi:"Chuyện có thể chuyển về đâu?", y:"Một khả năng, không phải điều chắc chắn.", o:[2,3]}
  ]},
  celtic: {ten:"Celtic Cross 10 lá", moTa:"Soi kỹ một chuyện lớn từ nhiều phía.", cot:5, viTri:[
    {ten:"Hiện tại", hoi:"Trung tâm của chuyện là gì?", y:"Tâm thế và hoàn cảnh chính.", o:[2,2]},
    {ten:"Thử thách", hoi:"Điều gì đang cắt ngang?", y:"Lực cản hoặc điều cần cân bằng.", o:[3,2]},
    {ten:"Nền tảng", hoi:"Bên dưới đang có gì?", y:"Gốc rễ, đôi khi bạn chưa nhận ra.", o:["2 / 4",3]},
    {ten:"Quá khứ gần", hoi:"Điều gì vừa đi qua?", y:"Ảnh hưởng đang nhạt dần.", o:[1,2]},
    {ten:"Điều hướng tới", hoi:"Bạn mong hoặc nhắm tới gì?", y:"Mục tiêu và điều bạn đang nghĩ nhiều.", o:["2 / 4",1]},
    {ten:"Sắp tới", hoi:"Điều gì có thể đến gần?", y:"Chuyển động kế tiếp để chuẩn bị.", o:[4,2]},
    {ten:"Bạn", hoi:"Bạn đang nhìn mình ra sao?", y:"Thái độ và cách bạn phản ứng.", o:[5,4]},
    {ten:"Xung quanh", hoi:"Người và cảnh quanh bạn thế nào?", y:"Ảnh hưởng từ bên ngoài.", o:[5,3]},
    {ten:"Hy vọng và lo ngại", hoi:"Bạn mong gì và sợ gì?", y:"Hai mặt thường đi cùng nhau.", o:[5,2]},
    {ten:"Hướng đi có thể", hoi:"Nếu giữ nhịp này, chuyện đi về đâu?", y:"Một xu hướng, bạn vẫn có quyền đổi.", o:[5,1]}
  ]}
};

// Cặp vị trí được đặt cạnh nhau khi tổng hợp (đếm từ 0).
const SO_CAP = {ba:[[0,1],[1,2]], nam:[[0,1],[2,3],[0,4]], celtic:[[0,1],[3,5],[2,4],[6,7],[8,9]]};

// Cặp lá có liên hệ đáng nói. loai: "nguoc" là kéo về hai phía, "cung" là cùng một mạch.
const CAP_LA = [
 ["major-07","major-12","nguoc","Một lá thúc tiến lên, một lá bảo tạm dừng. Xem việc nào nên làm ngay, việc nào nên chờ."],
 ["major-09","cups-03","nguoc","Một bên cần ở một mình, một bên muốn tụ họp. Chia giờ cho cả hai."],
 ["major-15","major-14","nguoc","Cám dỗ đứng cạnh chừng mực. Để ý chỗ nào đang quá đà."],
 ["major-19","major-18","nguoc","Sáng tỏ đứng cạnh mơ hồ. Kiểm tra phần nào đã rõ, phần nào còn đoán."],
 ["major-17","swords-09","nguoc","Hy vọng đứng cạnh lo âu. Cả hai đều đáng được nghe."],
 ["major-04","major-00","nguoc","Kế hoạch chặt đứng cạnh sự phóng khoáng. Giữ khung nhưng chừa chỗ để thử."],
 ["major-05","major-00","nguoc","Cách làm quen thuộc đứng cạnh lối đi mới. Chọn phần nào cần giữ."],
 ["pents-04","major-00","nguoc","Muốn giữ chắc và muốn nhảy ra đang kéo nhau. Thử một bước nhỏ có thể quay lại."],
 ["major-13","pents-04","nguoc","Đổi thay đứng cạnh níu giữ. Hỏi mình đang tiếc điều gì."],
 ["major-13","major-20","cung","Hai lá cùng nói về khép lại và tỉnh ra. Đây là lúc tổng kết."],
 ["major-16","major-17","cung","Đảo lộn đi kèm hồi phục. Sau phần khó vẫn có chỗ để gượng lại."],
 ["major-17","major-19","cung","Hy vọng và niềm vui tiếp sức cho nhau. Giữ điều đang làm tốt."],
 ["major-02","major-18","cung","Cả hai mời bạn nghe linh cảm. Vẫn kiểm chứng trước khi kết luận."],
 ["major-01","wands-01","cung","Chủ động và cảm hứng gặp nhau. Hợp để bắt đầu bản nhỏ."],
 ["major-06","cups-02","cung","Hai lá cùng nói về gắn kết. Sự thật lòng là điểm tựa."],
 ["major-21","pents-10","cung","Trọn vòng đi cùng bền vững. Nghĩ về chặng dài hơn."],
 ["swords-04","wands-10","cung","Gánh nặng đi cùng nhu cầu nghỉ. Bớt một việc trước khi làm thêm."]
];
