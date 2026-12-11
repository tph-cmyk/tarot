// Nội dung trang Học Tarot. Nguồn được đọc ngày 11/12/2026.
// loai: "su" = sự kiện lịch sử có nguồn, "truyen" = biểu tượng và hệ thống truyền thống,
// "nay" = cách diễn giải hiện đại, phần không ghi nguồn là cách trình bày của trang này.
const NGUON = {
  tarot: ["Wikipedia: Tarot", "https://en.wikipedia.org/wiki/Tarot"],
  rws: ["Wikipedia: Rider–Waite Tarot", "https://en.wikipedia.org/wiki/Rider%E2%80%93Waite_Tarot"],
  major: ["Wikipedia: Major Arcana", "https://en.wikipedia.org/wiki/Major_arcana"],
  minor: ["Wikipedia: Minor Arcana", "https://en.wikipedia.org/wiki/Minor_Arcana"],
  gd: ["Wikipedia: Hermetic Order of the Golden Dawn", "https://en.wikipedia.org/wiki/Hermetic_Order_of_the_Golden_Dawn"],
  waite: ["A. E. Waite, The Pictorial Key to the Tarot, phần III", "https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_3"],
  greerFool: ["Mary K. Greer: Eden Gray's Fool's Journey", "https://marykgreer.com/2008/03/27/eden-grays-fools-journey/"],
  greerNt: ["Mary K. Greer: Elemental Dignities", "https://marykgreer.com/2008/02/05/24/"]
};

const HOC = [
{ten:"Lịch sử Tarot", khoi:[
  {loai:"su", ds:[
    "Những bộ Tarot đầu tiên có ghi chép xuất hiện khoảng 1440 đến 1450 ở miền bắc Ý.",
    "Các thành phố được nhắc là Milan, Ferrara, Florence và Bologna.",
    "Mục đích ban đầu là chơi bài, chưa phải bói toán.",
    "Bộ Visconti-Sforza được vẽ giữa thế kỷ 15 cho gia đình cầm quyền Milan.",
    "Bộ cổ nhất làm tại Marseille còn được ghi nhận đề năm 1639.",
    "Thế kỷ 18, Court de Gébelin cho rằng Tarot giữ trí tuệ Ai Cập cổ.",
    "Thuyết Ai Cập này không có căn cứ lịch sử.",
    "Sau đó Etteilla, Éliphas Lévi và Papus phát triển thêm cách đọc huyền học.",
    "Hội huyền học Golden Dawn ra đời ở London khoảng 1887 đến 1888.",
    "Năm 1909, nhà xuất bản Rider phát hành bộ bài của A. E. Waite.",
    "Pamela Colman Smith vẽ tranh. Cả Smith và Waite đều thuộc Golden Dawn."
  ]},
  {loai:"nay", doan:["Trang này dùng bộ Rider-Waite-Smith. Nhiều người gọi là Waite-Smith để ghi nhận người vẽ."]}
], nguon:["tarot","major","gd","rws"]},

{ten:"Cấu trúc 78 lá", khoi:[
  {loai:"truyen", ds:[
    "22 lá Ẩn chính, đánh số từ 0 đến 21.",
    "56 lá Ẩn phụ, chia 4 chất. Mỗi chất có 14 lá.",
    "Mỗi chất gồm 10 lá số từ Át đến 10 và 4 lá hoàng gia.",
    "Điểm đáng nhớ của bộ này là các lá Ẩn phụ đều có tranh cảnh."
  ]},
  {loai:"su", doan:["Waite đổi chỗ Sức Mạnh và Công Lý. Sức Mạnh là số 8, Công Lý là số 11.","Việc đổi này để khớp với chiêm tinh: Sư Tử và Thiên Bình."]}
], nguon:["minor","rws","major"]},

{ten:"22 lá Ẩn chính và hành trình Chàng Khờ", khoi:[
  {loai:"su", doan:["Tên gọi Fool's Journey đến từ sách của Eden Gray năm 1970.","Mary K. Greer cho rằng ý tưởng có thể bắt nguồn từ cách viết của Waite."]},
  {loai:"nay", doan:["Đây là một câu chuyện để dễ nhớ, không phải ý định đã chứng minh của người làm bài.","Chàng Khờ đi qua từng lá và học một bài. Có thể chia thành ba chặng."]},
  {loai:"nay", tieuDe:"Chặng 1: lớn lên và làm quen với đời", la:["major-00","major-01","major-02","major-03","major-04","major-05","major-06","major-07"]},
  {loai:"nay", tieuDe:"Chặng 2: quay vào bên trong", la:["major-08","major-09","major-10","major-11","major-12","major-13","major-14"]},
  {loai:"nay", tieuDe:"Chặng 3: đối mặt và trọn vẹn", la:["major-15","major-16","major-17","major-18","major-19","major-20","major-21"]}
], nguon:["greerFool","major"]},

{ten:"Bốn chất và bốn nguyên tố", khoi:[
  {loai:"truyen", ds:[
    "Gậy, tiếng Anh là Wands, ứng với Lửa.",
    "Cốc, tiếng Anh là Cups, ứng với Nước.",
    "Kiếm, tiếng Anh là Swords, ứng với Khí.",
    "Tiền, tiếng Anh là Pentacles, ứng với Đất."
  ]},
  {loai:"nay", ds:[
    "Gậy nói về hành động, nhiệt huyết và sáng tạo.",
    "Cốc nói về cảm xúc, quan hệ và trực giác.",
    "Kiếm nói về suy nghĩ, lời nói và xung đột.",
    "Tiền nói về tiền bạc, công việc và cơ thể."
  ]},
  {loai:"truyen", tieuDe:"Nguyên tố hỗ trợ và kéo nhau", doan:["Golden Dawn có cách xét lực giữa các lá đứng cạnh nhau, ghi trong tài liệu Book T."], ds:[
    "Cùng nguyên tố thì lực mạnh lên, theo hướng tốt hoặc khó.",
    "Lửa với Khí, Nước với Đất: hỗ trợ nhau vừa phải.",
    "Lửa với Đất, Khí với Nước: gần như trung tính.",
    "Lửa với Nước, Khí với Đất: làm yếu nhau."
  ]}
], nguon:["minor","greerNt"]},

{ten:"Ý nghĩa các số từ Át đến 10", khoi:[
  {loai:"nay", doan:["Đây là khung gợi nhớ. Mỗi lá vẫn có tranh và ý riêng."], ds:[
    "Át: hạt giống, khởi đầu.",
    "2: lựa chọn và cân bằng.",
    "3: mở rộng và hợp tác.",
    "4: ổn định, đôi khi đứng yên.",
    "5: va chạm và mất cân bằng.",
    "6: hài hòa lại, cho và nhận.",
    "7: xem xét, thử lòng.",
    "8: chuyển động và rèn luyện.",
    "9: gần đến đích.",
    "10: trọn một chu kỳ, chuẩn bị sang vòng mới."
  ]}
]},

{ten:"16 lá hoàng gia", khoi:[
  {loai:"truyen", doan:["Bốn bậc thường dùng là Tiểu Đồng, Hiệp Sĩ, Nữ Hoàng và Vua."]},
  {loai:"nay", doan:["Một lá hoàng gia có thể là một người, một vai hoặc một thái độ của bạn."], ds:[
    "Tiểu Đồng: người học, tin mới, sự tò mò.",
    "Hiệp Sĩ: hành động và theo đuổi.",
    "Nữ Hoàng: làm chủ từ bên trong.",
    "Vua: làm chủ và dẫn dắt ra bên ngoài."
  ]},
  {loai:"nay", tieuDe:"Gậy", la:["wands-11","wands-12","wands-13","wands-14"]},
  {loai:"nay", tieuDe:"Cốc", la:["cups-11","cups-12","cups-13","cups-14"]},
  {loai:"nay", tieuDe:"Kiếm", la:["swords-11","swords-12","swords-13","swords-14"]},
  {loai:"nay", tieuDe:"Tiền", la:["pents-11","pents-12","pents-13","pents-14"]}
], nguon:["minor"]},

{ten:"Đọc biểu tượng trong tranh", khoi:[
  {loai:"nay", doan:["Nhìn tranh trước khi nhớ nghĩa. Hỏi: ai đang làm gì, đang nhìn về đâu."], ds:[
    "Nước thường gợi cảm xúc và tiềm thức.",
    "Núi thường gợi thử thách hoặc mục tiêu xa.",
    "Mặt trời gợi sáng rõ, mặt trăng gợi điều còn mờ.",
    "Hoa hồng trắng ở Chàng Khờ và Cái Chết hay được đọc là sự trong sạch.",
    "Hai cột của Nữ Tư Tế hay được đọc là hai mặt đối nhau.",
    "Dấu vô cực ở Nhà Ảo Thuật và Sức Mạnh hay được đọc là nguồn lực bền."
  ]}
]},

{ten:"Lá xuôi và lá ngược", khoi:[
  {loai:"nay", doan:["Có nhiều cách đọc lá ngược. Hãy chọn một cách và dùng nhất quán."], ds:[
    "Năng lượng của lá đang bị chặn hoặc chậm lại.",
    "Chủ đề đang diễn ra bên trong, chưa lộ ra.",
    "Mặt quá đà hoặc thiếu hụt của lá.",
    "Giai đoạn đang gỡ dần khỏi chuyện cũ."
  ]},
  {loai:"nay", doan:["Lá ngược không có nghĩa là điềm xấu. Một số người đọc không dùng lá ngược."]}
]},

{ten:"Các cách trải bài", khoi:[
  {loai:"nay", ds:[
    "Một lá: một gợi ý nhanh.",
    "Ba lá: đã qua, hiện tại, bước tiếp.",
    "Năm lá: vấn đề, trở ngại, nguyên nhân, lời khuyên, hướng đi."
  ]},
  {loai:"truyen", tieuDe:"Celtic Cross theo Waite", doan:["Waite gọi đây là phương pháp Celtic cổ. Tên gọi ấy không chứng minh nguồn gốc Celtic."], ds:[
    "1. Điều phủ lên: ảnh hưởng chung.",
    "2. Điều cắt ngang: trở ngại.",
    "3. Điều ở trên: mục tiêu hoặc lý tưởng.",
    "4. Điều ở dưới: nền tảng.",
    "5. Phía sau: ảnh hưởng vừa qua.",
    "6. Phía trước: ảnh hưởng sắp tới.",
    "7. Bản thân người hỏi.",
    "8. Môi trường xung quanh.",
    "9. Hy vọng hoặc lo sợ.",
    "10. Điều sẽ đến."
  ]},
  {loai:"nay", doan:["Trang này đánh số vị trí 3, 4, 5 theo cách khác Waite: dưới, quá khứ, trên.","Vị trí 10 được gọi là hướng đi có thể, để không coi là điều chắc chắn."]}
], nguon:["waite"]},

{ten:"Đọc nhiều lá cùng nhau", khoi:[
  {loai:"nay", ds:[
    "Đọc câu hỏi và vị trí trước, rồi mới đến nghĩa lá.",
    "Xem chất nào nhiều, chất nào vắng.",
    "Nhiều lá Ẩn chính cho thấy chuyện có thể đáng kể với bạn.",
    "Số hoặc hình ảnh lặp lại là một sợi dây nối.",
    "Hai lá trái ý nhau chỉ ra chỗ cần cân nhắc, không phải lỗi.",
    "Kể lại cả bộ thành một câu chuyện ngắn bằng lời của bạn."
  ]},
  {loai:"nay", doan:["Lá bài là công cụ suy ngẫm. Quyết định về sức khỏe, tiền và pháp lý cần người có chuyên môn."]}
]}
];
