// Simulated mock data (replace with actual API data later)
const users = [
  { fullname: 'John Doe', role: 'agent' },
  { fullname: 'Jane Smith', role: 'manager' },
  { fullname: 'Bob Brown', role: 'agent' }
];

const stocks = [
  { stockType: 'Product A', quantity: 100 },
  { stockType: 'Product B', quantity: 50 }
];

const sales = [
  { salesAgent: 'John Doe', stockItem: 'Product A', quantitySold: 15 },
  { salesAgent: 'Bob Brown', stockItem: 'Product B', quantitySold: 5 }
];

// Populate dashboard card values
document.getElementById('totalUsers').textContent = users.length;
document.getElementById('totalStock').textContent = stocks.length;
document.getElementById('totalSales').textContent = sales.length;
