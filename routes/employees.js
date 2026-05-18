var express = require('express');
var router = express.Router();

const EmployeeService = require('../services/employeeService');
const employeeService = new EmployeeService();

router.get('/', (req, res) => {
  const employees = employeeService.getEmployees();
  res.render('employeeList', { employees: employees });
});

// Add employee form
router.get('/add', (req, res) => {
  res.render('addEmployee', { errors: [], formData: {} });
});

// Add employee submit
router.post('/add', (req, res) => {
  const { employeeNumber, name, address, salary, role } = req.body;
  const errors = [];

  if (!employeeNumber || !name || !address || !salary || !role) {
    errors.push('All fields are required.');
  }

  if (salary && Number(salary) <= 0) {
    errors.push('Salary must be a positive number.');
  }

  if (employeeNumber) {
    const existing = employeeService.getEmployees();
    if (existing.find(e => e.employeeNumber === Number(employeeNumber))) {
      errors.push('Employee number ' + employeeNumber + ' is already in use.');
    }
  }

  if (errors.length > 0) {
    return res.render('addEmployee', { errors: errors, formData: req.body });
  }

  employeeService.createEmployee({
    employeeNumber: Number(employeeNumber),
    name: name,
    address: address,
    salary: Number(salary),
    role: role
  });

  res.redirect('/employees');
});

router.get('/delete/:employeeNumber', (req, res) => {
  const employees = employeeService.getEmployees();
  const employee = employees.find(
    (e) => e.employeeNumber === parseInt(req.params.employeeNumber)
  );
  if (!employee) return res.redirect('/employees');
  res.render('deleteEmployee', { employee: employee });
});

router.post('/delete/:employeeNumber', (req, res) => {
  employeeService.deleteEmployee(req.params.employeeNumber);
  res.redirect('/employees');
});

module.exports = router;
