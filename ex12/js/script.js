// Bài 12 — Ứng dụng in lịch tờ: nhập ngày/tháng/năm và kiểm tra ngày hợp lệ.

const toLich = document.getElementById("ket-qua");
const elNam = toLich.querySelector(".nam");
const elThang = toLich.querySelector(".thang");
const elNgay = toLich.querySelector(".ngay");
const elThu = toLich.querySelector(".thu");

const loiChao = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");
const thongBaoLoi = document.getElementById("loi");

const cacTruong = [
  { nhap: document.getElementById("o-ngay"), ten: "Ngày" },
  { nhap: document.getElementById("o-thang"), ten: "Tháng" },
  { nhap: document.getElementById("o-nam"), ten: "Năm" }
];

const laySoNguyen = (truong) => Number(truong.nhap.value);

const layThu = (ngayThang) => {
  const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(ngayThang);
  const chuThuong = thu.toLowerCase();
  return chuThuong.charAt(0).toUpperCase() + chuThuong.slice(1);
};

const hienThiLich = (ngay, thang, nam) => {
  const ngayThang = new Date(nam, thang - 1, ngay);

  const khop = [
    [ngayThang.getFullYear(), nam],
    [ngayThang.getMonth(), thang - 1],
    [ngayThang.getDate(), ngay]
  ].every(([thucTe, mongMuon]) => thucTe === mongMuon);

  if (!khop) {
    return false;
  }

  elNam.textContent = nam;
  elThang.textContent = "Tháng " + thang;
  elNgay.textContent = ngay;
  elThu.textContent = layThu(ngayThang);
  return true;
};

const capNhatLoiChao = () => {
  const gio = new Date().getHours();

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const conTrong = cacTruong.filter(({ nhap }) => nhap.value.trim() === "").map(({ ten }) => ten);
  if (conTrong.length > 0) {
    thongBaoLoi.textContent = `Vui lòng nhập đủ ${conTrong.join(", ")}.`;
    return;
  }

  const [ngay, thang, nam] = cacTruong.map(laySoNguyen);

  if (nam < 1000 || nam > 9999) {
    thongBaoLoi.textContent = "Năm phải có 4 chữ số (từ 1000 đến 9999).";
    return;
  }

  if (hienThiLich(ngay, thang, nam)) {
    thongBaoLoi.textContent = "";
  } else {
    thongBaoLoi.textContent = `Ngày ${ngay}/${thang}/${nam} không tồn tại.`;
  }
});

const homNay = new Date();
const ngayHomNay = [homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear()];

cacTruong.forEach(({ nhap }, thuTu) => {
  nhap.value = ngayHomNay[thuTu];
});

hienThiLich(...ngayHomNay);
capNhatLoiChao();
