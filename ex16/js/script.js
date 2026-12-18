// Bài 16 — Quản lý danh sách việc cần làm bằng mảng JavaScript + DOM.

const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");
const formEl = document.getElementById("thanh-nhap");
const oNhapEl = document.getElementById("o-nhap");

let danhSach = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
  { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
];

let idTiepTheo = 4;

const themViec = (ten) => {
  danhSach.push({ id: idTiepTheo, ten, hoanThanh: false });
  idTiepTheo += 1;
};

const xoaViec = (id) => {
  danhSach = danhSach.filter((viec) => viec.id !== id);
};

const daoTrangThai = (id) => {
  const viec = danhSach.find((item) => item.id === id);
  if (viec) {
    viec.hoanThanh = !viec.hoanThanh;
  }
};

const taoThepCongViec = (viec) => {
  const thep = document.createElement("li");
  thep.dataset.id = viec.id;
  if (viec.hoanThanh) {
    thep.classList.add("done");
  }

  const oKiem = document.createElement("input");
  oKiem.type = "checkbox";
  oKiem.className = "o-kem";
  oKiem.checked = viec.hoanThanh;
  oKiem.setAttribute("aria-label", `Đánh dấu "${viec.ten}" đã hoàn thành`);

  const nhan = document.createElement("span");
  nhan.className = "ten-viec";
  nhan.textContent = viec.ten;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xóa";
  nutXoa.setAttribute("aria-label", `Xóa "${viec.ten}"`);

  thep.append(oKiem, nhan, nutXoa);
  return thep;
};

const veDanhSach = () => {
  danhSachEl.replaceChildren();

  if (danhSach.length === 0) {
    const trong = document.createElement("li");
    trong.className = "rong";
    trong.textContent = "Chưa có công việc nào.";
    danhSachEl.appendChild(trong);
  } else {
    danhSach.forEach((viec) => danhSachEl.appendChild(taoThepCongViec(viec)));
  }

  const conLai = danhSach.filter((viec) => !viec.hoanThanh).length;
  chanTrangEl.textContent = conLai === 0
    ? "Tất cả công việc đã hoàn thành."
    : `Còn ${conLai} việc chưa hoàn thành`;
};

formEl.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  const ten = oNhapEl.value.trim();
  if (ten === "") {
    return;
  }
  themViec(ten);
  oNhapEl.value = "";
  oNhapEl.focus();
  veDanhSach();
});

danhSachEl.addEventListener("click", (suKien) => {
  const thep = suKien.target.closest("li");
  if (!thep || thep.classList.contains("rong")) {
    return;
  }

  const id = Number(thep.dataset.id);

  if (suKien.target.classList.contains("o-kem")) {
    return; // sự kiện change sẽ xử lý để tránh vẽ lại sớm hơn
  }

  if (suKien.target.closest(".nut-xoa")) {
    xoaViec(id);
  } else {
    daoTrangThai(id);
  }

  veDanhSach();
});

danhSachEl.addEventListener("change", (suKien) => {
  if (suKien.target.classList.contains("o-kem")) {
    daoTrangThai(Number(suKien.target.closest("li").dataset.id));
    veDanhSach();
  }
});

veDanhSach();
