var express = require('express');
var router = express.Router();

const EmployeeService = require('../services/employeeService');
const employeeService = new EmployeeService();

// List all employees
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
  const { name, address, salary, role } = req.body;
  const errors = [];

  if (!name || !address || !salary || !role) {
    errors.push('All fields are required.');
  }

  if (salary && Number(salary) <= 0) {
    errors.push('Salary must be a positive number.');
  }

  if (errors.length > 0) {
    return res.render('addEmployee', { errors: errors, formData: req.body });
  }

  employeeService.createEmployee({
    name: name,
    address: address,
    salary: Number(salary),
    role: role
  });

  res.redirect('/employees');
});

// Edit employee form
router.get('/edit/:employeeNumber', (req, res) => {
  const employees = employeeService.getEmployees();
  const employee = employees.find(
    (e) => e.employeeNumber === parseInt(req.params.employeeNumber)
  );
  if (!employee) return res.status(404).send('Employee not found');
  res.render('editEmployee', { employee, errors: [] });
});

// Edit employee submit
router.post('/edit/:employeeNumber', (req, res) => {
  const { name, address, salary, role } = req.body;
  const errors = [];

  if (!name || !address || !salary || !role) {
    errors.push('All fields are required.');
  }
  if (salary && Number(salary) <= 0) {
    errors.push('Salary must be a positive number.');
  }

  if (errors.length > 0) {
    return res.render('editEmployee', {
      employee: { employeeNumber: parseInt(req.params.employeeNumber), name, address, salary, role },
      errors
    });
  }

  const updated = employeeService.updateEmployee(req.params.employeeNumber, { name, address, salary, role });
  if (!updated) return res.status(404).send('Employee not found');
  res.redirect('/employees');
});

// Delete employee form
router.get('/delete/:employeeNumber', (req, res) => {
  const employees = employeeService.getEmployees();
  const employee = employees.find(
    (e) => e.employeeNumber === parseInt(req.params.employeeNumber)
  );
  if (!employee) return res.redirect('/employees');
  res.render('deleteEmployee', { employee: employee });
});

// Delete employee submit
router.post('/delete/:employeeNumber', (req, res) => {
  employeeService.deleteEmployee(req.params.employeeNumber);
  res.redirect('/employees');
});

// View single employee
router.get('/:employeeNumber', (req, res) => {
  const employee = employeeService.getEmployeeById(req.params.employeeNumber);
  if (!employee) return res.status(404).send('Employee not found');
  res.render('employeeDetail', { employee: employee });
});

module.exports = router;