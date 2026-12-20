// Bài 15 — Máy tính bỏ túi: nhập bằng nút bấm hoặc bàn phím vật lý.

const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const thongBaoEl = document.getElementById("thong-bao");
const cacNut = Array.from(document.querySelectorAll(".nut"));

const danhSachPhim = cacNut.map((nut) => nut.dataset.key);
const cacPhep = "+-×÷%".split("").filter((kyTu) => danhSachPhim.includes(kyTu));
const nutTheoPhim = cacNut.reduce((banDo, nut) => banDo.set(nut.dataset.key, nut), new Map());
const dau = { "*": "×", "/": "÷" };

const mayTinh = {
  bieuThuc: "",
  ketQua: "0",
  vuaTinh: false
};

/* ---------- Bộ tính biểu thức (ưu tiên phép nhân/chia) ---------- */

const tachToken = (bieuThuc) => {
  const tokens = [];
  let so = "";

  const luuSo = () => {
    if (so !== "") {
      tokens.push({ loai: "so", giaTri: Number(so) });
      so = "";
    }
  };

  for (const kyTu of bieuThuc) {
    if (/[0-9.]/.test(kyTu)) {
      so += kyTu;
    } else if ("+-×÷%()".includes(kyTu)) {
      luuSo();
      tokens.push({ loai: "toanTu", giaTri: kyTu });
    } else if (kyTu !== " ") {
      throw new Error("Ky tu khong ho tro");
    }
  }

  luuSo();
  return tokens;
};

const tinhBieuThuc = (bieuThuc) => {
  const tokens = tachToken(bieuThuc);
  let viTri = 0;

  const xem = () => tokens[viTri];
  const lay = () => tokens[viTri++];

  const thuaSo = () => {
    const token = xem();
    if (!token) {
      throw new Error("Bieu thuc thieu so hang");
    }
    if (token.loai === "toanTu" && token.giaTri === "-") {
      lay();
      return -thuaSo();
    }
    if (token.loai === "toanTu" && token.giaTri === "(") {
      lay();
      const ketQuaTrong = tong();
      const dong = xem();
      if (!dong || dong.giaTri !== ")") {
        throw new Error("Thieu dau dong");
      }
      lay();
      return ketQuaTrong;
    }
    if (token.loai === "so") {
      lay();
      return token.giaTri;
    }
    throw new Error("Bieu thuc sai cu phap");
  };

  const nhanChia = () => {
    let ketQua = thuaSo();
    let token = xem();
    while (token && (token.giaTri === "×" || token.giaTri === "÷" || token.giaTri === "%")) {
      lay();
      const benPhai = thuaSo();
      if (token.giaTri === "×") {
        ketQua *= benPhai;
      } else if (token.giaTri === "÷") {
        if (benPhai === 0) {
          throw new Error("Khong chia duoc cho 0");
        }
        ketQua /= benPhai;
      } else {
        ketQua %= benPhai;
      }
      token = xem();
    }
    return ketQua;
  };

  const tong = () => {
    let ketQua = nhanChia();
    let token = xem();
    while (token && (token.giaTri === "+" || token.giaTri === "-")) {
      lay();
      const benPhai = nhanChia();
      ketQua = token.giaTri === "+" ? ketQua + benPhai : ketQua - benPhai;
      token = xem();
    }
    return ketQua;
  };

  const ketQua = tong();
  if (viTri !== tokens.length || !Number.isFinite(ketQua)) {
    throw new Error("Bieu thuc sai cu phap");
  }
  return Math.round(ketQua * 1e10) / 1e10;
}

/* ---------- Hiển thị ---------- */

const veManHinh = () => {
  phepTinhEl.textContent = mayTinh.bieuThuc || " ";
  ketQuaEl.textContent = mayTinh.ketQua;
};

const thongBao = (noiDung) => {
  thongBaoEl.textContent = noiDung;
};

/* ---------- Xử lý một phím bấm ---------- */

const nhanPhim = (key) => {
  if (/^[0-9.]$/.test(key)) {
    if (mayTinh.vuaTinh) {
      mayTinh.bieuThuc = "";
      mayTinh.vuaTinh = false;
    }
    mayTinh.bieuThuc += key;
    thongBao(`Da nhan ${key}`);
  } else if (cacPhep.includes(key) || "(,)".includes(key)) {
    if (mayTinh.vuaTinh) {
      mayTinh.bieuThuc = mayTinh.ketQua === "Lỗi" ? "" : mayTinh.ketQua;
      mayTinh.vuaTinh = false;
    }
    const kyTuCuoi = mayTinh.bieuThuc.slice(-1);
    if (cacPhep.includes(kyTuCuoi) && cacPhep.includes(key)) {
      mayTinh.bieuThuc = mayTinh.bieuThuc.slice(0, -1) + key;
    } else {
      mayTinh.bieuThuc += key;
    }
    thongBao(`Da nhan ${key}`);
  } else if (key === "C") {
    mayTinh.bieuThuc = "";
    mayTinh.ketQua = "0";
    mayTinh.vuaTinh = false;
    thongBao("Da xoa toan bo");
  } else if (key === "=") {
    if (!mayTinh.bieuThuc) {
      return;
    }
    try {
      mayTinh.ketQua = String(tinhBieuThuc(mayTinh.bieuThuc));
      thongBao(`Ket qua la ${mayTinh.ketQua}`);
    } catch (error) {
      mayTinh.ketQua = "Lỗi";
      thongBao("Bieu thuc khong hop le");
    }
    mayTinh.vuaTinh = true;
  } else if (key === "Backspace") {
    mayTinh.bieuThuc = mayTinh.bieuThuc.slice(0, -1);
    mayTinh.vuaTinh = false;
    thongBao("Da xoa mot ky tu");
  } else {
    return;
  }

  veManHinh();
};

/* ---------- Nút bấm trên màn hình ---------- */

cacNut.forEach((nut) => {
  nut.addEventListener("click", () => nhanPhim(nut.dataset.key));
});

/* ---------- Bàn phím vật lý ---------- */

document.addEventListener("keydown", (suKien) => {
  let key = suKien.key;

  if (key === "Enter") {
    key = "=";
  } else if (key === "Escape" || key === "Delete") {
    key = "C";
  } else if (dau[key]) {
    key = dau[key];
  } else if (key !== "Backspace" && !danhSachPhim.includes(key)) {
    return;
  }

  if (suKien.key === "Enter" && suKien.target instanceof HTMLButtonElement) {
    return; // nút đang được focus sẽ tự kích hoạt bằng Enter
  }

  suKien.preventDefault();

  const nut = nutTheoPhim.get(key);
  if (nut) {
    nut.classList.add("is-active");
    setTimeout(() => nut.classList.remove("is-active"), 120);
  }

  nhanPhim(key);
});

veManHinh();
