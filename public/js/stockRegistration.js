const stocks = [];

document.getElementById('stockForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const stockType = this.stockType.value.trim();
  const quantity = parseInt(this.quantity.value, 10);

  if (!stockType || quantity < 1) {
    alert('Please enter a valid stock type and quantity.');
    return;
  }

  stocks.push({ stockType, quantity });
  alert('Stock added successfully!');
  this.reset();
  console.log('Stocks:', stocks);
});
