document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('managerForm');
  const tableBody = document.querySelector('#managerTable tbody');
  const submitBtn = document.getElementById('submitBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');

  let managers = [];
  let editIndex = -1;

  function renderTable() {
    tableBody.innerHTML = '';
    managers.forEach((manager, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${manager.name}</td>
        <td>${manager.email}</td>
        <td>${manager.phone}</td>
        <td>${manager.department}</td>
        <td>
          <button class="action-btn edit-btn" data-index="${index}">Edit</button>
          <button class="action-btn delete delete-btn" data-index="${index}">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });

    // Add event listeners for new buttons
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
    const manager = managers[index];
    form.managerName.value = manager.name;
    form.managerEmail.value = manager.email;
    form.managerPhone.value = manager.phone;
    form.managerDept.value = manager.department;

    editIndex = index;
    submitBtn.textContent = 'Update Manager';
    cancelEditBtn.classList.remove('hidden');
  }

  function cancelEdit() {
    form.reset();
    editIndex = -1;
    submitBtn.textContent = 'Register Manager';
    cancelEditBtn.classList.add('hidden');
  }

  function deleteEntry(index) {
    if (confirm('Are you sure you want to delete this manager?')) {
      managers.splice(index, 1);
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

    const name = form.managerName.value.trim();
    const email = form.managerEmail.value.trim();
    const phone = form.managerPhone.value.trim();
    const department = form.managerDept.value.trim();

    if (editIndex === -1) {
      managers.push({ name, email, phone, department });
    } else {
      managers[editIndex] = { name, email, phone, department };
    }

    renderTable();
    cancelEdit();
  });

  cancelEditBtn.addEventListener('click', cancelEdit);

  renderTable();
});
