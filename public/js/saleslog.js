document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('saleForm');
  const successMessage = document.getElementById('successMessage');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    clearErrors();
    let isValid = validateForm();
    if (isValid) {
      successMessage.style.display = 'block';
      form.reset();
    } else {
      successMessage.style.display = 'none';
    }
  });

  function clearErrors() {
    ['saleIdError', 'saleDateError', 'customerNameError', 'productSoldError', 'quantityError', 'priceError', 'salespersonError'].forEach(id => {
      document.getElementById(id).textContent = '';
    });
  }

  function validateForm() {
    let valid = true;

    if (!form.saleId.value.trim()) {
      showError('saleIdError', 'Sale ID is required.');
      valid = false;
    }
    if (!form.saleDate.value) {
      showError('saleDateError', 'Date of sale is required.');
      valid = false;
    }
    if (!form.customerName.value.trim()) {
      showError('customerNameError', 'Customer name is required.');
      valid = false;
    }
    if (!form.productSold.value.trim()) {
      showError('productSoldError', 'Product sold is required.');
      valid = false;
    }
    let quantityValue = parseInt(form.quantity.value, 10);
    if (isNaN(quantityValue) || quantityValue < 1) {
      showError('quantityError', 'Please enter a valid quantity (1 or more).');
      valid = false;
    }
    let priceValue = parseFloat(form.price.value);
    if (isNaN(priceValue) || priceValue < 0) {
      showError('priceError', 'Please enter a valid price (0 or more).');
      valid = false;
    }
    if (!form.salesperson.value.trim()) {
      showError('salespersonError', 'Salesperson name is required.');
      valid = false;
    }

    return valid;
  }

  function showError(id, message) {
    document.getElementById(id).textContent = message;
  }
});
