const toLich   = document.getElementById("ket-qua");
const elNam    = toLich.querySelector(".nam");     
const elThang  = toLich.querySelector(".thang");
const elNgay   = toLich.querySelector(".ngay");
const elThu    = toLich.querySelector(".thu");

const loiChao  = document.getElementById("loi-chao");
const form     = document.getElementById("form-lich");
const oNgay    = document.getElementById("o-ngay");
const oThang   = document.getElementById("o-thang");
const oNam     = document.getElementById("o-nam");
const thongBaoLoi = document.getElementById("loi");


function layThu(ngayThang) {
  const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(ngayThang);

  const chuThuong = thu.toLowerCase();
  return chuThuong.charAt(0).toUpperCase() + chuThuong.slice(1);
}

function hienThiLich(ngay, thang, nam) {
  const ngayThang = new Date(nam, thang - 1, ngay);

  if (
    ngayThang.getFullYear() !== nam ||
    ngayThang.getMonth() !== thang - 1 ||
    ngayThang.getDate() !== ngay
  ) {
    return false;
  }

  elNam.textContent   = nam;
  elThang.textContent = "Tháng " + thang;
  elNgay.textContent  = ngay;
  elThu.textContent   = layThu(ngayThang);
  return true;
}


function capNhatLoiChao() {
  const gio = new Date().getHours();    

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";    
  }
}


form.addEventListener("submit", function (event) {
  event.preventDefault();              

  const ngay  = parseInt(oNgay.value, 10);
  const thang = parseInt(oThang.value, 10);
  const nam   = parseInt(oNam.value, 10);

  if (isNaN(ngay) || isNaN(thang) || isNaN(nam)) {
    thongBaoLoi.textContent = "Vui lòng nhập đủ Ngày, Tháng, Năm.";
    return;                       
  }
  if (nam < 1000 || nam > 9999) {
    thongBaoLoi.textContent = "Năm phải có 4 chữ số (từ 1000 đến 9999).";
    return;
  }

  if (hienThiLich(ngay, thang, nam)) {
    thongBaoLoi.textContent = "";     
  } else {
    thongBaoLoi.textContent = "Ngày " + ngay + "/" + thang + "/" + nam + " không tồn tại.";
  }
});


const homNay = new Date();
oNgay.value  = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value   = homNay.getFullYear();

hienThiLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();
