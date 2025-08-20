function toggleSection(id) {
  const el = document.getElementById(id);
  el.classList.toggle('hidden');
}

function calculate() {
  const n1 = parseFloat(document.getElementById('num1').value) || 0;
  const n2 = parseFloat(document.getElementById('num2').value) || 0;
  document.getElementById('calc-result').innerText = '결과: ' + (n1 + n2);
}

function profit() {
  const buy = parseFloat(document.getElementById('buy').value) || 0;
  const sell = parseFloat(document.getElementById('sell').value) || 0;
  document.getElementById('profit-result').innerText = '순이익: ' + (sell - buy);
}

let records = [];
function addRecord() {
  const date = document.getElementById('date').value;
  const item = document.getElementById('item').value;
  const qty = parseInt(document.getElementById('qty').value) || 0;
  const amount = parseFloat(document.getElementById('amount').value) || 0;
  const type = document.getElementById('type').value;
  records.push({date, item, qty, amount, type});
  renderRecords();
}

function renderRecords() {
  const tbody = document.querySelector('#record-table tbody');
  tbody.innerHTML = '';
  let totalBuy = 0, totalSell = 0;
  records.forEach(r => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${r.date}</td><td>${r.item}</td><td>${r.qty}</td><td>${r.amount}</td><td>${r.type}</td>`;
    tbody.appendChild(row);
    if(r.type === 'buy') totalBuy += r.amount;
    else totalSell += r.amount;
  });
  const profit = totalSell - totalBuy;
  document.getElementById('summary').innerText =
    `구매 총합: ${totalBuy}, 판매 총합: ${totalSell}, 순이익: ${profit}`;
}
