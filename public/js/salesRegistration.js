const users = [
  { fullname: 'John Doe', role: 'agent' },
  { fullname: 'Jane Smith', role: 'manager' },
  { fullname: 'Bob Brown', role: 'agent' }
];

const stocks = [
  { stockType: 'Product A' },
  { stockType: 'Product B' }
];

const sales = [];

function populateSelect(selectElement, options, valueKey, textKey) {
  options.forEach(option => {
    const opt = document.createElement('option');
    opt.value = option[valueKey];
    opt.textContent = option[textKey];
    selectElement.appendChild(opt);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const salesAgentSelect = document.getElementById('salesAgent');
  const stockItemSelect = document.getElementById('stockItem');

  // Filter and populate sales agents
  populateSelect(salesAgentSelect, users.filter(u => u.role === 'agent'), 'fullname', 'fullname');
  populateSelect(stockItemSelect, stocks, 'stockType', 'stockType');
});

document.getElementById('salesForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const salesAgent = this.salesAgent.value;
  const stockItem = this.stockItem.value;
  const quantitySold = parseInt(this.quantitySold.value, 10);

  if (!salesAgent || !stockItem || quantitySold < 1) {
    alert('Please fill all fields correctly.');
    return;
  }

  sales.push({ salesAgent, stockItem, quantitySold });
  alert('Sale registered successfully!');
  this.reset();
  console.log('Sales:', sales);
});
