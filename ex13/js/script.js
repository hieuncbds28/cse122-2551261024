// Bài 13 — Đồng hồ số: tách chữ số hàng chục / hàng đơn vị và đổi ảnh mỗi giây.

const khungDongHo = document.getElementById("dong-ho");
const loiChaoEl = document.getElementById("loi-chao");

const oAnh = {
  gChuc: document.getElementById("g-chuc"),
  gDonVi: document.getElementById("g-don-vi"),
  pChuc: document.getElementById("p-chuc"),
  pDonVi: document.getElementById("p-don-vi"),
  sChuc: document.getElementById("s-chuc"),
  sDonVi: document.getElementById("s-don-vi")
};

// Giá trị 0..9 tương ứng tệp images/00.gif ... images/09.gif
function duongDanAnh(chuSo) {
  return `images/0${chuSo}.gif`;
}

function hangChuc(giaTri) {
  return Math.floor(giaTri / 10);
}

function hangDonVi(giaTri) {
  return giaTri % 10;
}

function hienThiCap(so, anhChuc, anhDonVi) {
  anhChuc.src = duongDanAnh(hangChuc(so));
  anhDonVi.src = duongDanAnh(hangDonVi(so));
}

function loiChao(gio) {
  if (gio < 12) return "Chào buổi sáng";
  if (gio < 14) return "Chào buổi trưa";
  if (gio < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}

function capNhatDongHo() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  hienThiCap(gio, oAnh.gChuc, oAnh.gDonVi);
  hienThiCap(phut, oAnh.pChuc, oAnh.pDonVi);
  hienThiCap(giay, oAnh.sChuc, oAnh.sDonVi);

  const haiSo = (so) => String(so).padStart(2, "0");
  khungDongHo.setAttribute("aria-label", `Đồng hồ số ${haiSo(gio)}:${haiSo(phut)}:${haiSo(giay)}`);
  loiChaoEl.textContent = loiChao(gio);
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
