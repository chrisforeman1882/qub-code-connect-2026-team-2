var express = require('express');
var router = express.Router();

const EmployeeService = require('../services/employeeService');
const JobRoleService = require('../services/jobRoleService');
const requireAdmin = require('../middleware/requireAdmin');
const employeeService = new EmployeeService();
const jobRoleService = new JobRoleService();

// List all employees
router.get('/', (req, res) => {
  const employees = employeeService.getEmployees();
  const roles = jobRoleService.getAllRoles();
  res.render('employeeList', { employees, roles });
});

// Add employee form
router.get('/add', (req, res) => {
  const roles = jobRoleService.getAllRoles();
  res.render('addEmployee', { errors: [], formData: {}, roles });
});

// Add employee submit
router.post('/add', requireAdmin, (req, res) => {
  const { name, address, salary, roleId } = req.body;
  const errors = [];

  if (!name || !address || !salary || !roleId) {
    errors.push('All fields are required.');
  }

  if (salary && Number(salary) <= 0) {
    errors.push('Salary must be a positive number.');
  }

  if (errors.length > 0) {
    const roles = jobRoleService.getAllRoles();
    return res.render('addEmployee', { errors, formData: req.body, roles });
  }

  employeeService.createEmployee({ name, address, salary: Number(salary), roleId: Number(roleId) });
  res.redirect('/employees');
});

// Edit employee form
router.get('/edit/:employeeNumber', (req, res) => {
  const employees = employeeService.getEmployees();
  const employee = employees.find(e => e.employeeNumber === parseInt(req.params.employeeNumber));
  if (!employee) return res.redirect('/employees');
  const roles = jobRoleService.getAllRoles();
  res.render('editEmployee', { employee, roles, errors: [] });
});

// Edit employee submit
router.post('/edit/:employeeNumber', requireAdmin, (req, res) => {
  const { name, address, salary, roleId } = req.body;
  const errors = [];

  if (!name || !address || !salary || !roleId) {
    errors.push('All fields are required.');
  }

  if (salary && Number(salary) <= 0) {
    errors.push('Salary must be a positive number.');
  }

  if (errors.length > 0) {
    const employees = employeeService.getEmployees();
    const employee = employees.find(e => e.employeeNumber === parseInt(req.params.employeeNumber));
    const roles = jobRoleService.getAllRoles();
    return res.render('editEmployee', { employee: { ...employee, ...req.body }, roles, errors });
  }

  const updated = employeeService.updateEmployee(req.params.employeeNumber, { name, address, salary, roleId });
  if (!updated) return res.redirect('/employees');
  res.redirect('/employees');
});

// Delete employee form
router.get('/delete/:employeeNumber', (req, res) => {
  const employees = employeeService.getEmployees();
  const employee = employees.find(e => e.employeeNumber === parseInt(req.params.employeeNumber));
  if (!employee) return res.redirect('/employees');
  const roles = jobRoleService.getAllRoles();
  res.render('deleteEmployee', { employee, roles });
});

// Delete employee submit
router.post('/delete/:employeeNumber', requireAdmin, (req, res) => {
  employeeService.deleteEmployee(req.params.employeeNumber);
  res.redirect('/employees');
});

// View single employee
router.get('/:employeeNumber', (req, res) => {
  const employee = employeeService.getEmployeeById(req.params.employeeNumber);
  if (!employee) return res.status(404).send('Employee not found');
  const roles = jobRoleService.getAllRoles();
  res.render('employeeDetail', { employee, roles });
});

module.exports = router;

