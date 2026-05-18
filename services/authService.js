const fs = require('fs');

class AuthService {
    constructor() {
        this.filePath = 'auth.json';
    }

    readUsers() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            return JSON.parse(data);
        } catch (err) {
            return [];
        }
    }

    validateLogin(email, password) {
        const users = this.readUsers();
        const user = users.find(u => u.email === email);
        if (!user || user.password !== password) return null;
        return { id: user.id, name: user.name, email: user.email };
    }
}

module.exports = AuthService;
