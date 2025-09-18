async function loadUsers() {
  try {
    // Replace with your backend endpoint
    const response = await fetch('https://your-backend-api.com/api/users');
    if (!response.ok) throw new Error('Failed to fetch users');
    const users = await response.json();

    const tbody = document.querySelector('#usersTable tbody');
    tbody.innerHTML = '';

    users.forEach(user => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>`;
      tbody.appendChild(tr);
    });
  } catch (error) {
    alert('Error loading users: ' + error.message);
  }
}

loadUsers();
