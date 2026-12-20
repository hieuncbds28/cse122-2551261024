// Bài 13 — Đồng hồ số: tách chữ số hàng chục / hàng đơn vị và đổi ảnh mỗi giây.

const khungDongHo = document.getElementById("dong-ho");
const loiChaoEl = document.getElementById("loi-chao");
const duPhongEl = document.getElementById("du-phong");

const cacCap = [
  ["g-chuc", "g-don-vi"],
  ["p-chuc", "p-don-vi"],
  ["s-chuc", "s-don-vi"]
].map(([chuc, donVi]) => ({
  chuc: document.getElementById(chuc),
  donVi: document.getElementById(donVi)
}));

// Giá trị 0..9 tương ứng tệp images/00.gif ... images/09.gif
const duongDanAnh = (chuSo) => `images/0${chuSo}.gif`;

const hangChuc = (giaTri) => Math.floor(giaTri / 10);

const hangDonVi = (giaTri) => giaTri % 10;

const hienThiCap = (so, cap) => {
  cap.chuc.src = duongDanAnh(hangChuc(so));
  cap.donVi.src = duongDanAnh(hangDonVi(so));
};

// Đề bài chỉ dùng ba lời chào, mỗi câu kết thúc bằng dấu chấm than.
const loiChao = (gio) => {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
};

const haiSo = (so) => String(so).padStart(2, "0");

const capNhatDongHo = () => {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();
  const chuoiGio = `${haiSo(gio)}:${haiSo(phut)}:${haiSo(giay)}`;

  [gio, phut, giay].forEach((so, thuTu) => hienThiCap(so, cacCap[thuTu]));

  duPhongEl.textContent = chuoiGio;
  khungDongHo.setAttribute("aria-label", `Đồng hồ số ${chuoiGio}`);
  loiChaoEl.textContent = loiChao(gio);
};

// Nếu ảnh GIF không tải được, khung đồng hồ chuyển sang hiển thị giờ bằng chữ.
const batLoiAnh = (anh) => {
  anh.addEventListener("error", () => khungDongHo.classList.add("mat-anh"));
};

const kiemTraAnh = () => {
  cacCap
    .flatMap((cap) => [cap.chuc, cap.donVi])
    .concat(Array.from(document.querySelectorAll(".hai-cham")))
    .forEach(batLoiAnh);
};

// Căn lần cập nhật đầu tiên đúng mốc giây để các nhịp 1000 ms không bị trôi.
const choDenDauGiay = (ham) => {
  const conLai = 1000 - (Date.now() % 1000);
  setTimeout(() => {
    ham();
    setInterval(ham, 1000);
  }, conLai);
};

capNhatDongHo();
kiemTraAnh();
choDenDauGiay(capNhatDongHo);
