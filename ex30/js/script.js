const dialog = document.getElementById('themBaiTap');
const form = document.getElementById('formThemBaiTap');
const danhSach = document.getElementById('bao-cao');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const ten = document.getElementById('tenBaiTap').value.trim();
  const chuong = document.getElementById('chonChuong').value;

  const dong = document.createElement('li');
  dong.className = 'list-group-item d-flex justify-content-between align-items-center';
  const nhan = document.createElement('span');
  nhan.textContent = `${chuong} — ${ten}`;
  const huy = document.createElement('span');
  huy.className = 'badge theme-primary';
  huy.textContent = 'Mới 0%';
  dong.append(nhan, huy);
  danhSach.append(dong);

  form.reset();
  dialog.querySelector('[data-bs-dismiss="dialog"]').click();
});
