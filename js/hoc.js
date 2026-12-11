// Dựng trang Học Tarot từ data/hoc.js. Dựng một lần.
const NHAN = {su:"Lịch sử", truyen:"Truyền thống", nay:"Diễn giải hiện đại"};

function khoiDongHoc(){
  $("trangHoc").append(...HOC.map((muc,i) => {
    const d = the("details", "bai-hoc");
    d.open = i === 0;
    d.append(the("summary", "", muc.ten));
    for(const k of muc.khoi){
      const hop = the("div", "khoi");
      hop.append(the("span", "nhan " + k.loai, NHAN[k.loai]));
      if(k.tieuDe) hop.append(the("h3", "", k.tieuDe));
      (k.doan || []).forEach(c => hop.append(the("p", "", c)));
      if(k.ds || k.la){
        const ul = the("ul");
        (k.ds || []).forEach(c => ul.append(the("li", "", c)));
        (k.la || []).forEach(id => {
          const l = BAI.find(b => b.id === id), li = the("li");
          li.append(lienKet("#la/" + id, l.ten), " · " + l.tuKhoa.xuoi.split(" · ").join(", ").toLowerCase());
          ul.append(li);
        });
        hop.append(ul);
      }
      d.append(hop);
    }
    const nguon = the("p", "phu nguon", muc.nguon ? "Nguồn: " : "Phần này là cách trình bày của trang, chưa gắn nguồn riêng.");
    (muc.nguon || []).forEach((ma,j) => {
      const a = lienKet(NGUON[ma][1], NGUON[ma][0]);
      a.target = "_blank"; a.rel = "noopener";
      nguon.append(j ? " · " : "", a);
    });
    d.append(nguon);
    return d;
  }));
}
