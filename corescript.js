'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('employeeForm');
  const tbody = document.querySelector('#employeeTable tbody');

  // Initialize employees from localStorage or empty array
  let employees = JSON.parse(localStorage.getItem('employees')) || [];

  // Render employee rows
  function renderEmployees() {
    tbody.innerHTML = '';
    employees.forEach((employee, index) => {
      const tr = document.createElement('tr');

      // Format salary with two decimals and commas
      const formattedSalary = Number(employee.salary).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

      tr.innerHTML = `
        <td>${employee.name}</td>
        <td>${employee.email}</td>
        <td>${employee.position}</td>
        <td style="text-align: right;">$${formattedSalary}</td>
        <td>
          <button class="action-btn" aria-label="Delete ${employee.name}" data-index="${index}">Delete</button>
        </td>
      `;

      tbody.appendChild(tr);
    });
  }

  // Save employees array to localStorage
  function saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(employees));
  }

  // Handle form submission - add employee
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const position = form.position.value.trim();
    const salary = form.salary.value.trim();

    if (!name || !email || !position || !salary || Number(salary) < 0) {
      alert('Please complete all fields with valid information.');
      return;
    }

    employees.push({ name, email, position, salary });
    saveEmployees();
    renderEmployees();

    form.reset();
    form.name.focus();
  });

  // Delegate delete button clicks
  tbody.addEventListener('click', (event) => {
    if (event.target.classList.contains('action-btn')) {
      const idx = event.target.getAttribute('data-index');
      if (idx !== null) {
        employees.splice(idx, 1);
        saveEmployees();
        renderEmployees();
      }
    }
  });

  // Initial render
  renderEmployees();
});
