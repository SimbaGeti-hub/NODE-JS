const users = [];

document.getElementById('userForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const fullname = this.fullname.value.trim();
  const phone = this.phone.value.trim();
  const role = this.role.value;

  if (!fullname || !phone || !role) {
    alert('Please fill all fields');
    return;
  }

  users.push({ fullname, phone, role });
  alert('User registered successfully');
  this.reset();
  console.log('Users:', users);
});
