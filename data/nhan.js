// Nhãn chủ đề và tính chất của từng lá, đặt theo từ khóa đang có trong dữ liệu.
// Dùng để nối các lá. Tính chất: t = thuận, k = khó, h = hai mặt. Chiều lá không tự quyết tính chất.
// Mỗi dòng: mã | nhãn xuôi | tính chất xuôi | nhãn ngược | tính chất ngược
const CHU_DE_NHAN = {batdau:"khởi đầu", ketthuc:"kết thúc", matmat:"mất mát", nghi:"nghỉ và lắng lại", hanhdong:"hành động", cham:"chậm và tạm dừng",
  xungdot:"va chạm", ganbo:"gắn kết", tachroi:"khoảng cách", thanhqua:"thành quả", gang:"gánh sức", kiemsoat:"nắm giữ", buong:"buông và nới",
  ro:"sự rõ ràng", mo:"sự mơ hồ", chon:"lựa chọn", hoc:"học và rèn", tin:"hy vọng và niềm tin", lo:"lo âu", chiase:"cho và nhận",
  vui:"niềm vui", camxuc:"cảm xúc", doi:"đổi thay", vung:"vững vàng", noi:"lời nói và cách đối xử"};
const NGUOC_HUONG = [["batdau","ketthuc"],["hanhdong","nghi"],["hanhdong","cham"],["ganbo","tachroi"],["ganbo","xungdot"],["kiemsoat","buong"],["ro","mo"],["tin","lo"],["vui","matmat"],["vung","doi"]];
const NHAN_LA = {};
`
major-00|batdau|t|hanhdong|h
major-01|hanhdong|t|mo|h
major-02|nghi,mo|h|mo|h
major-03|chiase|t|gang|k
major-04|kiemsoat,vung|h|kiemsoat|k
major-05|hoc|h|doi|h
major-06|ganbo,chon|t|tachroi,chon|k
major-07|hanhdong,kiemsoat|t|mo,gang|k
major-08|vung|t|lo|k
major-09|nghi|h|tachroi|h
major-10|doi|h|cham|k
major-11|ro|h|mo|k
major-12|cham,buong|h|cham|k
major-13|ketthuc,doi|h|kiemsoat,cham|k
major-14|vung|t|gang|k
major-15|kiemsoat|k|buong,ro|t
major-16|doi,ro|k|cham,doi|h
major-17|tin|t|lo|k
major-18|mo|h|ro|t
major-19|vui,thanhqua|t|vui|h
major-20|ro,doi|h|lo,cham|k
major-21|thanhqua,ketthuc|t|cham|h
wands-01|batdau,hanhdong|t|cham|h
wands-02|chon|t|mo,cham|k
wands-03|doi,thanhqua|t|cham|k
wands-04|vui,vung|t|doi|h
wands-05|xungdot|h|buong|h
wands-06|thanhqua|t|lo|h
wands-07|vung,xungdot|h|gang|k
wands-08|hanhdong|t|cham|h
wands-09|vung,gang|h|gang,lo|k
wands-10|gang|k|buong,chiase|t
wands-11|batdau|t|cham|h
wands-12|hanhdong|t|hanhdong|k
wands-13|vung|t|lo|k
wands-14|hanhdong,kiemsoat|t|kiemsoat,noi|k
cups-01|camxuc,batdau|t|kiemsoat,camxuc|k
cups-02|ganbo|t|tachroi|k
cups-03|vui,ganbo|t|noi|k
cups-04|nghi,camxuc|h|batdau|t
cups-05|matmat|k|doi|t
cups-06|camxuc|t|cham|h
cups-07|chon,mo|h|ro,chon|t
cups-08|tachroi,doi|h|cham,chon|h
cups-09|vui,thanhqua|t|lo|h
cups-10|ganbo,vui|t|xungdot,tachroi|k
cups-11|camxuc,batdau|t|mo,camxuc|k
cups-12|camxuc,ganbo|t|mo,camxuc|k
cups-13|camxuc,chiase|t|camxuc,gang|k
cups-14|vung,camxuc|t|kiemsoat,noi|k
swords-01|ro|t|mo,noi|k
swords-02|cham,chon|h|ro,gang|h
swords-03|matmat|k|cham,matmat|h
swords-04|nghi|t|lo,hanhdong|h
swords-05|xungdot|k|buong|t
swords-06|doi|h|cham|k
swords-07|mo|h|ro|h
swords-08|kiemsoat,lo|k|buong,ro|t
swords-09|lo|k|tin|t
swords-10|ketthuc,matmat|k|batdau,kiemsoat|h
swords-11|hoc|t|noi|k
swords-12|hanhdong|h|xungdot,hanhdong|k
swords-13|ro,noi|h|noi|k
swords-14|ro,vung|h|kiemsoat|k
pents-01|batdau,vung|t|matmat|k
pents-02|doi|h|gang|k
pents-03|chiase,hoc|t|xungdot|k
pents-04|kiemsoat,vung|h|buong,matmat|h
pents-05|matmat,tachroi|k|chiase,doi|t
pents-06|chiase|t|chiase,kiemsoat|k
pents-07|cham|h|lo,cham|k
pents-08|hoc|t|gang|k
pents-09|vung,thanhqua|t|kiemsoat,noi|k
pents-10|vung,thanhqua|t|xungdot|k
pents-11|hoc,batdau|t|mo|k
pents-12|vung,cham|t|cham|k
pents-13|chiase,vung|t|gang|k
pents-14|vung,thanhqua|t|kiemsoat|k
`.trim().split("\n").forEach(d => {
  const [id, nx, tx, nn, tn] = d.split("|");
  NHAN_LA[id] = {xuoi:{nhan:nx.split(","), tinhChat:tx}, nguoc:{nhan:nn.split(","), tinhChat:tn}};
});
