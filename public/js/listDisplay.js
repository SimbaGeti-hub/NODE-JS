// Mock data to display - replace with actual DB queries in backend integration
const users = [
  { fullname: 'John Doe', role: 'agent' },
  { fullname: 'Jane Smith', role: 'manager' }
];
const stocks = [
  { stockType: 'Product A', quantity: 100 },
  { stockType: 'Product B', quantity: 50 }
];
const sales = [
  { salesAgent: 'John Doe', stockItem: 'Product A', quantitySold: 15 }
];

// Utility to populate table body from data array and columns keys
function populateTable(tableId, dataArray, columns) {
  const tbody = document.getElementById(tableId).querySelector('tbody');
  tbody.innerHTML = '';

  dataArray.forEach(item => {
    const tr = document.createElement('tr');
    columns.forEach(col => {
      const td = document.createElement('td');
      td.textContent = item[col] !== undefined ? item[col] : '';
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

// Fill tables on page load
document.addEventListener('DOMContentLoaded', () => {
  populateTable('usersTable', users, ['fullname', 'role']);
  populateTable('stocksTable', stocks, ['stockType', 'quantity']);
  populateTable('salesTable', sales, ['salesAgent', 'stockItem', 'quantitySold']);
});
