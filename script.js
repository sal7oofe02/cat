
let rows = [];

fetch('data.json')
  .then(r => r.json())
  .then(data => {
    rows = data;
    render(rows);
  });

function render(data){
  const tbody = document.getElementById('tbody');
  tbody.innerHTML = '';
  data.forEach(r => {
    tbody.innerHTML += `
      <tr>
        <td>${r["نوع المركبة"]}</td>
        <td>${r["تاريخ البيان"]}</td>
        <td>${r["رقم البيان"]}</td>
        <td>${r["المستفيد"]}</td>
        <td>${r["القيمة المحلية"]}</td>
      </tr>
    `;
  });
}

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value;
  const filtered = rows.filter(r =>
    Object.values(r).some(v => String(v).includes(q))
  );
  render(filtered);
});
