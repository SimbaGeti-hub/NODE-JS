document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('stockForm');
  const tableBody = document.querySelector('#stockTable tbody');
  const submitBtn = document.getElementById('submitBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');

  let stocks = [];
  let editIndex = -1;

  function renderTable() {
    tableBody.innerHTML = '';
    stocks.forEach((stock, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${stock.name}</td>
        <td>${stock.category}</td>
        <td>${stock.quantity}</td>
        <td>${stock.price.toFixed(2)}</td>
        <td>
          <button class="action-btn edit-btn" data-index="${index}">Edit</button>
          <button class="action-btn delete delete-btn" data-index="${index}">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });

    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
      button.addEventListener('click', e => {
        const idx = e.target.getAttribute('data-index');
        startEdit(parseInt(idx));
      });
    });

    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
      button.addEventListener('click', e => {
        const idx = e.target.getAttribute('data-index');
        deleteEntry(parseInt(idx));
      });
    });
  }

  function startEdit(index) {
    const stock = stocks[index];
    form.stockName.value = stock.name;
    form.stockCategory.value = stock.category;
    form.stockQuantity.value = stock.quantity;
    form.stockPrice.value = stock.price;

    editIndex = index;
    submitBtn.textContent = 'Update Stock';
    cancelEditBtn.classList.remove('hidden');
  }

  function cancelEdit() {
    form.reset();
    editIndex = -1;
    submitBtn.textContent = 'Register Stock';
    cancelEditBtn.classList.add('hidden');
  }

  function deleteEntry(index) {
    if (confirm('Are you sure you want to delete this stock entry?')) {
      stocks.splice(index, 1);
      if (editIndex === index) {
        cancelEdit();
      } else if (editIndex > index) {
        editIndex--;
      }
      renderTable();
    }
  }

  form.addEventListener('submit', e => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = form.stockName.value.trim();
    const category = form.stockCategory.value.trim();
    const quantity = parseInt(form.stockQuantity.value, 10);
    const price = parseFloat(form.stockPrice.value);

    if (editIndex === -1) {
      stocks.push({ name, category, quantity, price });
    } else {
      stocks[editIndex] = { name, category, quantity, price };
    }

    renderTable();
    cancelEdit();
  });

  cancelEditBtn.addEventListener('click', cancelEdit);

  renderTable();
});
