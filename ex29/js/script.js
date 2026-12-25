const cac_o = [...document.querySelectorAll(".pagination .page-item")];
const truoc = cac_o[0];
const sau = cac_o[cac_o.length - 1];
const cac_trang = cac_o.slice(1, -1);
const tong = cac_trang.length;

const bat_khoat = (o, duoc) => {
  o.classList.toggle("disabled", !duoc);
  const link = o.querySelector(".page-link");
  link.toggleAttribute("tabindex", !duoc);
  if (!duoc) link.tabIndex = -1;
  link.setAttribute("aria-disabled", String(!duoc));
};

const hien_thi = (n) => {
  cac_trang.forEach((o, i) => {
    const link = o.querySelector(".page-link");
    o.classList.toggle("active", i + 1 === n);
    if (i + 1 === n) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  bat_khoat(truoc, n > 1);
  bat_khoat(sau, n < tong);
  document.querySelector(".table-responsive").scrollTop = 0;
};

let hien_tai = 1;
cac_o.forEach((o) => o.querySelector(".page-link").addEventListener("click", (e) => {
  e.preventDefault();
  const yeu = e.target.closest(".page-link").getAttribute("data-trang");
  if (yeu === "prev") hien_tai = Math.max(1, hien_tai - 1);
  else if (yeu === "next") hien_tai = Math.min(tong, hien_tai + 1);
  else hien_tai = Number(yeu);
  hien_thi(hien_tai);
}));
