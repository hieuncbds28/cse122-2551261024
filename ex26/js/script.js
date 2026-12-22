// Bài 26 — Form đăng ký CLB Lập trình Web
// Chỉ hai việc: chặn trang khi gửi, kiểm tra biểu mẫu bằng API chuẩn rồi
// kết xuất hộp thông báo; và ẩn thông báo khi người dùng bấm "Nhập lại".

const form = document.getElementById('dang-ky');
const ketQua = document.getElementById('ketQua');

const giaTri = (id) => document.getElementById(id).value.trim();
const kyNang = () => {
  const duocChon = form.querySelector('input[name="kn"]:checked');
  return duocChon ? duocChon.value : 'Chưa chọn';
};

const hien = (noiDung) => {
  ketQua.textContent = noiDung;
  ketQua.classList.remove('d-none');
};

const an = () => {
  ketQua.textContent = '';
  ketQua.classList.add('d-none');
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    an();
    form.reportValidity();
    return;
  }

  hien(`Đăng ký thành công: ${giaTri('hoTen')} (${giaTri('maSV')} - ${giaTri('lop')})`
    + ` / Kỹ năng: ${kyNang()}`);
});

form.addEventListener('reset', () => {
  an();
});
