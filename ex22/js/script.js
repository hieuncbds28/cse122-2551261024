// Bài 22 — Toggle Sáng / Tối: thêm/xóa class .toi trên <body>

const KHOA_LUU = "cse122-ex22-chu-de";

const docLuu = () => {
  try {
    return window.localStorage.getItem(KHOA_LUU);
  } catch (loi) {
    return null;
  }
};

const luu = (toi) => {
  try {
    window.localStorage.setItem(KHOA_LUU, toi ? "toi" : "sang");
  } catch (loi) {
    /* trình duyệt chặn storage khi mở trang qua file:// */
  }
};

const capNhatNut = (nut, toi) => {
  nut.setAttribute("aria-checked", String(toi));
  nut.setAttribute("aria-label", toi ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối");
};

const ganChuDe = (toi) => {
  document.body.classList.toggle("toi", toi);
  const nut = document.getElementById("cong-tat");
  if (nut) {
    capNhatNut(nut, toi);
  }
  luu(toi);
};

const khoiDong = () => {
  const nut = document.getElementById("cong-tat");
  if (!nut) {
    return;
  }
  const daLuu = docLuu();
  ganChuDe(daLuu ? daLuu === "toi" : document.body.classList.contains("toi"));
  nut.addEventListener("click", () => ganChuDe(!document.body.classList.contains("toi")));
};

document.addEventListener("DOMContentLoaded", khoiDong);
