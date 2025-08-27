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

  // Hardcoded login credentials (for demo)
  const USERS = {
    admin: { password: 'admin123', role: 'Admin' },
    manager: { password: 'manager123', role: 'Manager' },
    employee: { password: 'employee123', role: 'Employee' },
  };

  let currentUser = null;
  let employees = JSON.parse(localStorage.getItem('employees')) || [];
  let editIndex = null; // Index for editing employee

  // Show/hide sections based on login state
  function updateUIByRole() {
    if (!currentUser) {
      loginSection.classList.remove('hidden');
      appSection.classList.add('hidden');
    } else {
      loginSection.classList.add('hidden');
      appSection.classList.remove('hidden');
      // Only Admin can add/edit/delete employees
      const isAdmin = currentUser.role === 'Admin';
      employeeForm.style.display = isAdmin ? 'grid' : 'none';

      clearForm();
      renderEmployees();
    }
  }

  // Login form submission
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

  // Logout
  logoutBtn.addEventListener('click', () => {
    currentUser = null;
    updateUIByRole();
  });

  // Render employee list
  function renderEmployees() {
    employeeTableBody.innerHTML = '';

    if (employees.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 7;
      td.textContent = 'No employees found.';
      td.style.textAlign = 'center';
      tr.appendChild(td);
      employeeTableBody.appendChild(tr);
      return;
    }

    employees.forEach((emp, idx) => {
      const tr = document.createElement('tr');

      const formattedSalary = Number(emp.salary).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

      tr.innerHTML = `
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.position}</td>
        <td>${emp.role}</td>
        <td>${emp.department}</td>
        <td style="text-align:right;">$${formattedSalary}</td>
        <td>
          ${
            currentUser.role === 'Admin'
              ? `<button class="action-btn edit-btn" data-index="${idx}">Edit</button>
                 <button class="action-btn" data-index="${idx}">Delete</button>`
              : ''
          }
        </td>
      `;

      employeeTableBody.appendChild(tr);
    });
  }

  // Save employees to localStorage
  function saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(employees));
  }

  // Clear form and reset editIndex
  function clearForm() {
    employeeForm.reset();
    editIndex = null;
    employeeForm.querySelector('button[type=submit]').textContent = 'Add Employee';
  }

  // Add or update employee form submission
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

    if (editIndex === null) {
      // Add new employee
      employees.push({ name, email, position, role, department, salary });
    } else {
      // Update employee
      employees[editIndex] = { name, email, position, role, department, salary };
    }

    saveEmployees();
    clearForm();
    renderEmployees();
  });

  // Handle Edit/Delete clicks via delegation
  employeeTableBody.addEventListener('click', (e) => {
    const target = e.target;
    if (!target.classList.contains('action-btn')) return;

    const idx = Number(target.getAttribute('data-index'));
    if (target.classList.contains('edit-btn')) {
      // Populate form with employee data for editing
      const emp = employees[idx];
      employeeForm.name.value = emp.name;
      employeeForm.email.value = emp.email;
      employeeForm.position.value = emp.position;
      employeeForm.role.value = emp.role;
      employeeForm.department.value = emp.department;
      employeeForm.salary.value = emp.salary;

      editIndex = idx;
      employeeForm.querySelector('button[type=submit]').textContent = 'Update Employee';
    } else {
      // Delete employee
      if (confirm('Are you sure you want to delete this employee?')) {
        employees.splice(idx, 1);
        saveEmployees();
        renderEmployees();
        if (editIndex === idx) clearForm();
      }
    }
  });

  // Initialize UI on page load
  updateUIByRole();
});
