document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('userForm');
  const tableBody = document.querySelector('#userTable tbody');
  const submitBtn = document.getElementById('submitBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');

  let users = [];
  let editIndex = -1;

  function renderTable() {
    tableBody.innerHTML = '';
    users.forEach((user, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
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
    const user = users[index];
    form.userName.value = user.name;
    form.userEmail.value = user.email;
    form.userPassword.value = ''; // clear password for security when editing
    form.userRole.value = user.role;

    editIndex = index;
    submitBtn.textContent = 'Update User';
    cancelEditBtn.classList.remove('hidden');
  }

  function cancelEdit() {
    form.reset();
    editIndex = -1;
    submitBtn.textContent = 'Register User';
    cancelEditBtn.classList.add('hidden');
  }

  function deleteEntry(index) {
    if (confirm('Are you sure you want to delete this user?')) {
      users.splice(index, 1);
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

    const name = form.userName.value.trim();
    const email = form.userEmail.value.trim();
    const password = form.userPassword.value;
    const role = form.userRole.value;

    // If editing, don't update password if left blank
    if (editIndex === -1) {
      users.push({ name, email, password, role });
    } else {
      let updatedUser = { ...users[editIndex], name, email, role };
      if (password.length >= 6) {
        updatedUser.password = password;
      }
      users[editIndex] = updatedUser;
    }

    renderTable();
    cancelEdit();
  });

  cancelEditBtn.addEventListener('click', cancelEdit);

  renderTable();
});
