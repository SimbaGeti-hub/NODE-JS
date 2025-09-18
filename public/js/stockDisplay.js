async function loadStock() {
  try {
    // Replace with your backend endpoint
    const response = await fetch('https://your-backend-api.com/api/stock');
    if (!response.ok) throw new Error('Failed to fetch stock data');
    const stockItems = await response.json();

    const tbody = document.querySelector('#stockTable tbody');
    tbody.innerHTML = '';

    stockItems.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.productId}</td>
        <td>${item.productName}</td>
        <td>${item.quantity}</td>
        <td>${item.category}</td>`;
      tbody.appendChild(tr);
    });
  } catch (error) {
    alert('Error loading stock data: ' + error.message);
  }
}

loadStock();
