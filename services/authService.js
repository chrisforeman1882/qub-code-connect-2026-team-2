const fs = require('fs');

class AuthService {
    constructor() {
        this.filePath = 'users.json';
    }

    readUsers() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            return JSON.parse(data);
        } catch (err) {
            return [];
        }
    }

    writeUsers(users) {
        fs.writeFileSync(this.filePath, JSON.stringify(users, null, 2), 'utf8');
    }

    validateLogin(email, password) {
        const users = this.readUsers();
        const user = users.find(u => u.email === email);
        if (!user || user.password !== password) return null;
        return { id: user.id, email: user.email, accessRole: user.accessRole || 'user' };
    }

    validateRegistration(email, password) {
        const errors = [];
        if (!email || !password) {
            errors.push('Email and password are required.');
        }
        if (password && password.length < 6) {
            errors.push('Password must be at least 6 characters.');
        }
        return errors;
    }

    register(email, password) {
        const users = this.readUsers();
        if (users.find(u => u.email === email)) return null;
        const newUser = {
            id: users.length ? users[users.length - 1].id + 1 : 1,
            email,
            password,
            accessRole: 'user',
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        this.writeUsers(users);
        return { id: newUser.id, email: newUser.email, accessRole: 'user' };
    }
}

module.exports = AuthService;
