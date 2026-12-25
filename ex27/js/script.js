const dialog = document.getElementById('md');
const title = document.getElementById('mdTitle');
const body = document.getElementById('mdBody');

dialog.addEventListener('show.bs.dialog', (event) => {
  const trigger = event.relatedTarget;
  if (!trigger) return;
  title.textContent = trigger.dataset.title;
  body.textContent = trigger.dataset.info;
});
