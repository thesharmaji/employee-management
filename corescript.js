'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('employeeForm');
  const tbody = document.querySelector('#employeeTable tbody');

  // Load stored employees or empty array
  let employees = JSON.parse(localStorage.getItem('employees')) || [];

  // Render employee table rows
  function render() {
    tbody.innerHTML = '';
    employees.forEach((emp, idx) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.position}</td>
        <td>
          <button class="action-btn" aria-label="Delete ${emp.name}" data-index="${idx}">Delete</button>
        </td>
      `;

      tbody.appendChild(row);
    });
  }

  // Save employees to local storage
  function save() {
    localStorage.setItem('employees', JSON.stringify(employees));
  }

  // Form submit handler
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const position = form.position.value.trim();

    if (!name || !email || !position) {
      alert('Please fill out all fields.');
      return;
    }

    // Add new employee and update UI
    employees.push({ name, email, position });
    save();
    render();

    // Reset form
    form.reset();
    form.name.focus();
  });

  // Delegate delete button clicks
  tbody.addEventListener('click', e => {
    if (e.target.classList.contains('action-btn')) {
      const index = e.target.getAttribute('data-index');

      if (index !== null) {
        employees.splice(index, 1);
        save();
        render();
      }
    }
  });

  // Initial render on page load
  render();
});
