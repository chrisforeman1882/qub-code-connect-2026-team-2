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
  const { errors } = employeeService.createEmployee(req.body);

  if (errors.length > 0) {
    return res.render('addEmployee', { errors: errors, formData: req.body });
  }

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

module.exports = router;