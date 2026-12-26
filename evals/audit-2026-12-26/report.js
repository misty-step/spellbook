const rows = [...document.querySelectorAll('.skill')];
const filter = document.querySelector('#filter');
const expand = document.querySelector('#expand');
const visible = () => rows.filter(row => !row.hidden);

function updateLabels() {
  const active = visible();
  document.querySelector('.count').textContent = active.length + ' of ' + rows.length;
  expand.textContent = active.every(row => row.open) ? 'Collapse all' : 'Expand all';
}

function filterRows() {
  for (const row of rows) row.hidden = !!filter.value && !row.classList.contains(filter.value);
  updateLabels();
}

filter.addEventListener('change', filterRows);
for (const row of rows) row.addEventListener('toggle', updateLabels);
expand.addEventListener('click', () => {
  const active = visible();
  const open = active.some(row => !row.open);
  for (const row of active) row.open = open;
  updateLabels();
});
document.querySelector('.tools').hidden = false;
filterRows();

let openBeforePrint;
window.addEventListener('beforeprint', () => {
  openBeforePrint = [...document.querySelectorAll('details:not([open])')];
  for (const row of rows) row.hidden = false;
  for (const item of openBeforePrint) item.open = true;
});
window.addEventListener('afterprint', () => {
  for (const item of openBeforePrint) item.open = false;
  filterRows();
});
