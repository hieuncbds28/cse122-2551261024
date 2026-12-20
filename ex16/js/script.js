// Bài 16 — Quản lý danh sách việc cần làm bằng mảng JavaScript + DOM.

const KHOA_LUU = "ex16-danh-sach";

const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");
const baoLoiEl = document.getElementById("bao-loi");
const formEl = document.getElementById("thanh-nhap");
const oNhapEl = document.getElementById("o-nhap");

let dungBanPhim = false;

const viecMacDinh = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
  { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
];

/* ---------- Lưu trữ cục bộ ---------- */

const docTuLuuTru = () => {
  try {
    return JSON.parse(localStorage.getItem(KHOA_LUU));
  } catch (loi) {
    return null;
  }
};

const luuDanhSach = () => {
  try {
    localStorage.setItem(KHOA_LUU, JSON.stringify({ danhSach, idTiepTheo }));
  } catch (loi) {
    return;
  }
};

const duLieuLuu = docTuLuuTru();
const danhSachLuu = duLieuLuu && Array.isArray(duLieuLuu.danhSach) ? duLieuLuu.danhSach : null;

let danhSach = danhSachLuu
  ? danhSachLuu
      .filter((viec) => viec && typeof viec.ten === "string")
      .map((viec) => ({
        id: Number(viec.id) || 0,
        ten: viec.ten,
        hoanThanh: Boolean(viec.hoanThanh)
      }))
  : viecMacDinh.map((viec) => ({ ...viec }));

let idTiepTheo = danhSach.reduce((max, viec) => Math.max(max, viec.id + 1), 1);

/* ---------- Thao tác trên mảng ---------- */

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

/* ---------- Vẽ danh sách ---------- */

const taoThepCongViec = (viec) => {
  const thep = document.createElement("li");
  thep.dataset.id = viec.id;
  if (viec.hoanThanh) {
    thep.classList.add("done");
  }

  const oKiem = document.createElement("input");
  oKiem.type = "checkbox";
  oKiem.className = "o-kiem";
  oKiem.checked = viec.hoanThanh;
  oKiem.setAttribute("aria-label", `Đánh dấu "${viec.ten}" đã hoàn thành`);

  const nhan = document.createElement("span");
  nhan.className = "ten-viec";
  nhan.textContent = viec.ten;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";
  nutXoa.setAttribute("aria-label", `Xoá "${viec.ten}"`);

  thep.append(oKiem, nhan, nutXoa);
  return thep;
};

const luuVTriFocus = () => {
  const dangFocus = document.activeElement;
  const thep = dangFocus instanceof Element ? dangFocus.closest("li") : null;
  if (!thep || !danhSachEl.contains(thep) || !dungBanPhim) {
    return null;
  }
  return {
    id: String(thep.dataset.id),
    laNutXoa: dangFocus.classList.contains("nut-xoa")
  };
};

const hoiVTriFocus = (duLieu) => {
  if (!duLieu) {
    return;
  }
  const thep = Array.from(danhSachEl.children).find((item) => String(item.dataset.id) === duLieu.id);
  if (!thep) {
    oNhapEl.focus();
    return;
  }
  const dich = duLieu.laNutXoa ? thep : thep.querySelector(".o-kiem");
  if (dich) {
    dich.focus();
  }
};

const veDanhSach = () => {
  const vTriFocus = luuVTriFocus();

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
  chanTrangEl.textContent = `Còn ${conLai} việc chưa hoàn thành`;

  luuDanhSach();
  hoiVTriFocus(vTriFocus);
};

/* ---------- Sự kiện ---------- */

document.addEventListener("keydown", () => {
  dungBanPhim = true;
});

document.addEventListener("mousedown", () => {
  dungBanPhim = false;
});

formEl.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  const ten = oNhapEl.value.trim();

  if (ten === "") {
    oNhapEl.classList.add("loi");
    baoLoiEl.textContent = "Hãy nhập tên công việc trước khi bấm Thêm.";
    oNhapEl.focus();
    return;
  }

  oNhapEl.classList.remove("loi");
  baoLoiEl.textContent = "";
  themViec(ten);
  oNhapEl.value = "";
  oNhapEl.focus();
  veDanhSach();
});

oNhapEl.addEventListener("input", () => {
  if (oNhapEl.value.trim() !== "") {
    oNhapEl.classList.remove("loi");
    baoLoiEl.textContent = "";
  }
});

danhSachEl.addEventListener("click", (suKien) => {
  const thep = suKien.target.closest("li");
  if (!thep || thep.classList.contains("rong")) {
    return;
  }

  const id = Number(thep.dataset.id);

  if (suKien.target.classList.contains("o-kiem")) {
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
  if (suKien.target.classList.contains("o-kiem")) {
    daoTrangThai(Number(suKien.target.closest("li").dataset.id));
    veDanhSach();
  }
});

veDanhSach();
