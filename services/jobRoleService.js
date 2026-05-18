const fs = require('fs');

class JobRoleService {
  constructor() {
    this.filePath = 'jobRole.json';
  }

  getJobRoles() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading job roles:', err);
      return [];
    }
  }
}

module.exports = JobRoleService;
