const fs = require('fs');

class EmployeeService {
    constructor() {
        this.filePath = "employee.json";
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
        newEmployee.employeeNumber = employees.length
            ? employees[employees.length - 1].employeeNumber + 1
            : 1;
        employees.push(newEmployee);
        this.writeEmployees(employees);
        return newEmployee;
    }

    deleteEmployee(employeeNumber) {
        const employees = this.readEmployees();
        const filtered = employees.filter(
            (e) => e.employeeNumber !== parseInt(employeeNumber)
        );
        if (filtered.length === employees.length) return false;
        this.writeEmployees(filtered);
        return true;
    }
}

module.exports = EmployeeService;
