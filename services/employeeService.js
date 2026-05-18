const fs = require('fs');

class EmployeeService {
  constructor() {
    this.filePath = 'employee.json';
  }

  getEmployees() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading employees:', err);
      return [];
    }
    readEmployees() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            return JSON.parse(data);
        } catch (err) {
            console.error('Error reading employees:', err);
            return [];
        }
    }

    writeEmployees(employees) {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(employees, null, 2), 'utf8');
        } catch (err) {
            console.error('Error writing employees:', err);
        }
    }

    getEmployees() {
        return this.readEmployees();
    }

    createEmployee(newEmployee) {
        const employees = this.readEmployees();
        employees.push(newEmployee);
        this.writeEmployees(employees);
        return newEmployee;
    }

  getEmployees() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading employees:', err);
      return [];
    }
  }

  deleteEmployee(employeeNumber) {
    const employees = this.getEmployees();
    const filtered = employees.filter(
      (e) => e.employeeNumber !== parseInt(employeeNumber)
    );
    if (filtered.length === employees.length) return false; // not found
    fs.writeFileSync(this.filePath, JSON.stringify(filtered, null, 2), 'utf8');
    return true;
  }
}

module.exports = EmployeeService;
