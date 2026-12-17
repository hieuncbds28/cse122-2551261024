// Bài 17 — Client-side validation cho form "Đăng ký tài khoản".

const form = document.getElementById("the-dk");
const trangThai = document.getElementById("trang-thai");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s.]{2,}$/;
let daGui = false;

const quyTac = [
  {
    o: oHoTen,
    tb: document.getElementById("tb-ho-ten"),
    kiemTra: (giaTri) => {
      if (giaTri.trim() === "") return "Không được để trống";
      if (giaTri.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
      return null;
    }
  },
  {
    o: oEmail,
    tb: document.getElementById("tb-email"),
    kiemTra: (giaTri) => {
      const value = giaTri.trim();
      if (value === "") return "Không được để trống";
      if (!value.includes("@")) return "Email không hợp lệ (thiếu ký tự @)";
      if (!mauEmail.test(value)) return "Email không hợp lệ (thiếu tên miền, ví dụ nv@tlu.edu.vn)";
      return null;
    }
  },
  {
    o: oMatKhau,
    tb: document.getElementById("tb-mat-khau"),
    kiemTra: (giaTri) => {
      if (giaTri === "") return "Không được để trống";
      if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
      return null;
    }
  },
  {
    o: oXacNhan,
    tb: document.getElementById("tb-xac-nhan"),
    kiemTra: (giaTri) => {
      if (giaTri === "") return "Mật khẩu nhập lại không được để trống";
      if (giaTri !== oMatKhau.value) return "Mật khẩu nhập lại chưa khớp với mật khẩu ở trên";
      return null;
    }
  }
];

function kiemTra(truong) {
  const loi = truong.kiemTra(truong.o.value);
  const anTrangThai = truong.o.value === "" && !daGui;

  truong.o.classList.toggle("loi", !anTrangThai && loi !== null);
  truong.o.classList.toggle("ok", !anTrangThai && loi === null);
  truong.o.setAttribute("aria-invalid", String(!anTrangThai && loi !== null));

  if (anTrangThai) {
    truong.tb.className = "tb";
    truong.tb.textContent = "";
  } else if (loi === null) {
    truong.tb.className = "tb ok";
    truong.tb.textContent = "✓ Hợp lệ";
  } else {
    truong.tb.className = "tb loi";
    truong.tb.textContent = `✗ ${loi}`;
  }

  return loi === null;
}

function kiemTraToanForm() {
  return quyTac.reduce((hopLe, truong) => kiemTra(truong) && hopLe, true);
}

quyTac.forEach((truong) => {
  truong.o.addEventListener("input", () => {
    kiemTra(truong);
    if (truong.o === oMatKhau && oXacNhan.value !== "") {
      kiemTra(quyTac[3]);
    }
  });
});

form.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  daGui = true;

  if (kiemTraToanForm()) {
    trangThai.className = "trang-thai ok";
    trangThai.textContent = "✓ Dữ liệu hợp lệ — đã gửi form đăng ký.";
  } else {
    trangThai.className = "trang-thai loi";
    trangThai.textContent = "✗ Vui lòng sửa các ô đang báo lỗi bên dưới.";
    const dauTien = quyTac.find((truong) => truong.o.classList.contains("loi"));
    if (dauTien) {
      dauTien.o.focus();
    }
  }
});
