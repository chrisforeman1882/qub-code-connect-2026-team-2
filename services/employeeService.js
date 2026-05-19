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

    getEmployeeById(employeeNumber) {
        const employees = this.readEmployees();
        return employees.find((e) => e.employeeNumber === parseInt(employeeNumber)) || null;
    }

    validate(data) {
        const errors = [];
        if (!data.name || !data.address || !data.salary || !data.roleId) {
            errors.push('All fields are required.');
        }
        if (data.salary && Number(data.salary) <= 0) {
            errors.push('Salary must be a positive number.');
        }
        return errors;
    }

    createEmployee(newEmployee) {
        const errors = this.validate(newEmployee);
        if (errors.length > 0) return { errors, employee: null };
        const employees = this.readEmployees();
        newEmployee.employeeNumber = employees.length
            ? employees[employees.length - 1].employeeNumber + 1
            : 1;
        newEmployee.salary = Number(newEmployee.salary);
        newEmployee.roleId = Number(newEmployee.roleId);
        employees.push(newEmployee);
        this.writeEmployees(employees);
        return { errors: [], employee: newEmployee };
    }

    updateEmployee(employeeNumber, data) {
        const employees = this.readEmployees();
        const index = employees.findIndex(e => e.employeeNumber === parseInt(employeeNumber));
        if (index === -1) return null;
        employees[index] = {
            ...employees[index],
            name: data.name,
            address: data.address,
            salary: Number(data.salary),
            roleId: Number(data.roleId)
        };
        this.writeEmployees(employees);
        return employees[index];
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
