const fs = require('fs');

class JobRoleService {
    constructor() {
        this.filePath = 'jobRoles.json';
    }

    readRoles() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            return JSON.parse(data);
        } catch (err) {
            return [];
        }
    }

    writeRoles(roles) {
        fs.writeFileSync(this.filePath, JSON.stringify(roles, null, 2), 'utf8');
    }

    getAllRoles() {
        return this.readRoles();
    }

    getRoleById(id) {
        return this.readRoles().find(r => r.id === id) || null;
    }

    updateRole(id, updated) {
        const roles = this.readRoles();
        const index = roles.findIndex(r => r.id === id);
        if (index === -1) return null;
        roles[index] = { id, ...updated };
        this.writeRoles(roles);
        return roles[index];
    }

    createRole(data) {
        const roles = this.readRoles();
        const maxId = roles.length > 0 ? Math.max(...roles.map(r => r.id)) : 0;
        const newRole = { id: maxId + 1, ...data };
        roles.push(newRole);
        this.writeRoles(roles);
        return newRole;
    }

    validate(data) {
        const errors = [];
        if (!data.name || !data.level || !data.capability || !data.description) {
            errors.push('All fields are required.');
        }
        return errors;
    }

    deleteRole(id) {
        const roles = this.readRoles();
        const index = roles.findIndex(r => r.id === id);
        if (index === -1) return null;
        const deleted = roles.splice(index, 1)[0];
        this.writeRoles(roles);
        return deleted;
    }
}

module.exports = JobRoleService;
