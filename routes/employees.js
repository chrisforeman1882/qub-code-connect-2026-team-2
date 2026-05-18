var express = require('express');
var router = express.Router();

const EmployeeService = require('../services/employeeService');
const employeeService = new EmployeeService();

router.get('/', (req, res) => {
  const employees = employeeService.getEmployees();
  res.render('employeeList', { employees: employees });
});


// 1. GET Route: Fetch specific employee details and render pre-populated edit form
router.get('/edit/:id', (req, res) => {
  const employeeId = req.params.id;
  const employee = employeeService.getEmployeeById(employeeId);

  if (!employee) {
    return res.status(404).send('Employee not found');
  }

  // Renders your edit form view and passes the employee object data to it
  res.render('editEmployee', {
    title: 'Edit Employee',
    employee: employee
  });
});

// 2. POST Route: Process form submission to update employee details in employee.json
router.post('/edit/:id', (req, res) => {
  const employeeId = req.params.id;

  // Passes the ID from the URL and form data from req.body to your service layer
  const success = employeeService.updateEmployee(employeeId, req.body);

  if (!success) {
    return res.status(404).send('Failed to update employee. Employee not found.');
  }

  // Redirect back to your employee list view after saving changes successfully
  res.redirect('/employees');
});

module.exports = router;
