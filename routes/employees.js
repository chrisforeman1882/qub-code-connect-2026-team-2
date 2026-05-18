var express = require('express');
var router = express.Router();

const EmployeeService = require('../services/employeeService');
const employeeService = new EmployeeService();

router.get('/', (req, res) => {
  const employees = employeeService.getEmployees();
  res.render('employeeList', { employees: employees });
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
