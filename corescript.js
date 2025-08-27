'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const loginSection = document.getElementById('loginSection');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const appSection = document.getElementById('appSection');
  const logoutBtn = document.getElementById('logoutBtn');

  const employeeForm = document.getElementById('employeeForm');
  const employeeTableBody = document.querySelector('#employeeTable tbody');

  // Demo credentials
  const USERS = {
    admin: { password: 'admin123', role: 'Admin' },
    manager: { password: 'manager123', role: 'Manager' },
    employee: { password: 'employee123', role: 'Employee' },
  };

  let currentUser = null;
  let employees = JSON.parse(localStorage.getItem('employees')) || [];
  let editIndex = null;

  function updateUIByRole() {
    if (!currentUser) {
      loginSection.classList.remove('hidden');
      appSection.classList.add('hidden');
    } else {
      loginSection.classList.add('hidden');
      appSection.classList.remove('hidden');
      clearForm();
      renderEmployees();
      // Only Admin can add/edit/delete
      employeeForm.style.display = (currentUser.role === 'Admin') ? 'grid' : 'none';
    }
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = loginForm.username.value.trim();
    const password = loginForm.password.value.trim();
    if (USERS[username] && USERS[username].password === password) {
      currentUser = { username, role: USERS[username].role };
      loginError.textContent = '';
      loginForm.reset();
      updateUIByRole();
    } else {
      loginError.textContent = 'Invalid username or password.';
    }
  });

  logoutBtn.addEventListener('click', () => {
    currentUser = null;
    updateUIByRole();
  });

  function renderEmployees() {
    employeeTableBody.innerHTML = '';
    if (employees.length === 0) {
      employeeTableBody.innerHTML = '<tr><td colspan="7" style="text-align:center;">No employees found.</td></tr>';
    } else {
      employees.forEach((emp, idx) => {
        const formattedSalary = Number(emp.salary).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
        let actions = '';
        if (currentUser.role === 'Admin') {
          actions = `
            <button class="action-btn edit-btn" data-index="${idx}">Edit</button>
            <button class="action-btn delete-btn" data-index="${idx}">Delete</button>
          `;
        }
        employeeTableBody.innerHTML += `
          <tr>
            <td>${emp.name}</td>
            <td>${emp.email}</td>
            <td>${emp.position}</td>
            <td>${emp.role}</td>
            <td>${emp.department}</td>
            <td style="text-align:right;">$${formattedSalary}</td>
            <td>${actions}</td>
          </tr>
        `;
      });
    }
  }

  function saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(employees));
  }

  function clearForm() {
    employeeForm.reset();
    editIndex = null;
    employeeForm.querySelector('button[type=submit]').textContent = 'Add Employee';
  }

  employeeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = employeeForm.name.value.trim();
    const email = employeeForm.email.value.trim();
    const position = employeeForm.position.value.trim();
    const role = employeeForm.role.value;
    const department = employeeForm.department.value.trim();
    const salary = employeeForm.salary.value.trim();
    if (!name || !email || !position || !role || !department || !salary || Number(salary) < 0) {
      alert('Please fill all fields correctly.');
      return;
    }
    if (editIndex == null) {
      employees.push({ name, email, position, role, department, salary });
    } else {
      employees[editIndex] = { name, email, position, role, department, salary };
    }
    saveEmployees();
    clearForm();
    renderEmployees();
  });

  employeeTableBody.addEventListener('click', (e) => {
    const btn = e.target;
    if (!btn.classList.contains('action-btn')) return;
    const idx = Number(btn.getAttribute('data-index'));
    if (btn.classList.contains('edit-btn')) {
      const emp = employees[idx];
      employeeForm.name.value = emp.name;
      employeeForm.email.value = emp.email;
      employeeForm.position.value = emp.position;
      employeeForm.role.value = emp.role;
      employeeForm.department.value = emp.department;
      employeeForm.salary.value = emp.salary;
      editIndex = idx;
      employeeForm.querySelector('button[type=submit]').textContent = 'Update Employee';
    } else if (btn.classList.contains('delete-btn')) {
      if (confirm('Are you sure you want to delete this employee?')) {
        employees.splice(idx, 1);
        saveEmployees();
        renderEmployees();
        if (editIndex === idx) clearForm();
      }
    }
  });

  updateUIByRole();
});
