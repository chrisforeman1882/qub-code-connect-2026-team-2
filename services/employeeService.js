const fs = require('fs');

class EmployeeService {
    constructor() {
        this.filePath = 'employee.json';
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


    // 1. Find a single employee by ID to pre-populate the edit form
    getEmployeeById(id) {
        const employees = this.getEmployees();
        return employees.find(emp => String(emp.employeeNumber) === String(id)); 
    }

    // 2. Update employee details and save back to the JSON file
    updateEmployee(id, updatedData) {
        try {
            const employees = this.getEmployees();
            const index = employees.findIndex(emp => String(emp.employeeNumber) === String(id));

            if (index === -1) {
                return false; // Employee not found
            }

            // Acceptance Criteria satisfied: updates allowed fields, locks employee number
            employees[index] = {
                ...employees[index], 
                name: updatedData.name,
                address: updatedData.address,
                salary: Number(updatedData.salary), 
                role: updatedData.role
            };

            fs.writeFileSync(this.filePath, JSON.stringify(employees, null, 2), 'utf8');
            return true; 
        } catch (err) {
            console.error('Error updating employee:', err);
            return false;
        }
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


    // 1. Find a single employee by ID to pre-populate the edit form
    getEmployeeById(id) {
        const employees = this.getEmployees();
        return employees.find(emp => String(emp.employeeNumber) === String(id)); 
    }

    // 2. Update employee details and save back to the JSON file
    updateEmployee(id, updatedData) {
        try {
            const employees = this.getEmployees();
            const index = employees.findIndex(emp => String(emp.employeeNumber) === String(id));

            if (index === -1) {
                return false; // Employee not found
            }

            // Acceptance Criteria satisfied: updates allowed fields, locks employee number
            employees[index] = {
                ...employees[index], 
                name: updatedData.name,
                address: updatedData.address,
                salary: Number(updatedData.salary), 
                role: updatedData.role
            };

            fs.writeFileSync(this.filePath, JSON.stringify(employees, null, 2), 'utf8');
            return true; 
        } catch (err) {
            console.error('Error updating employee:', err);
            return false;
        }
    }


    // 1. Find a single employee by ID to pre-populate the edit form
    getEmployeeById(id) {
        const employees = this.getEmployees();
        return employees.find(emp => String(emp.employeeNumber) === String(id)); 
    }

    // 2. Update employee details and save back to the JSON file
    updateEmployee(id, updatedData) {
        try {
            const employees = this.getEmployees();
            const index = employees.findIndex(emp => String(emp.employeeNumber) === String(id));

            if (index === -1) {
                return false; // Employee not found
            }

            // Acceptance Criteria satisfied: updates allowed fields, locks employee number
            employees[index] = {
                ...employees[index], 
                name: updatedData.name,
                address: updatedData.address,
                salary: Number(updatedData.salary), 
                role: updatedData.role
            };

            fs.writeFileSync(this.filePath, JSON.stringify(employees, null, 2), 'utf8');
            return true; 
        } catch (err) {
            console.error('Error updating employee:', err);
            return false;
        }
    }
}




module.exports = EmployeeService;
