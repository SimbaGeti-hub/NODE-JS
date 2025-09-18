async function loadSales() {
  try {
    // Replace with your backend endpoint
    const response = await fetch('https://your-backend-api.com/api/sales');
    if (!response.ok) throw new Error('Failed to fetch sales data');
    const sales = await response.json();

    const tbody = document.querySelector('#salesTable tbody');
    tbody.innerHTML = '';

    sales.forEach(sale => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${sale.id}</td>
        <td>${new Date(sale.date).toLocaleDateString()}</td>
        <td>${sale.product}</td>
        <td>${sale.quantity}</td>
        <td>${sale.totalPrice.toFixed(2)}</td>`;
      tbody.appendChild(tr);
    });
  } catch (error) {
    alert('Error loading sales data: ' + error.message);
  }
}

loadSales();
