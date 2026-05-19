var express = require('express');
var router = express.Router();
const AuthService = require('../services/authService');
const authService = new AuthService();

router.get('/login', (req, res) => {
    if (req.session.user) return res.redirect('/');
    res.render('login', { error: null });
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = authService.validateLogin(email, password);
    if (!user) {
        return res.render('login', { error: 'Invalid email or password.' });
    }
    req.session.user = user;
    res.redirect('/');
});

router.get('/register', (req, res) => {
    if (req.session.user) return res.redirect('/');
    res.render('register', { errors: [], formData: {} });
});

router.post('/register', (req, res) => {
    const { email, password } = req.body;
    const errors = [];

    if (!email || !password) {
        errors.push('Email and password are required.');
    }
    if (password && password.length < 6) {
        errors.push('Password must be at least 6 characters.');
    }

    if (errors.length > 0) {
        return res.render('register', { errors, formData: req.body });
    }

    const user = authService.register(email, password);
    if (!user) {
        return res.render('register', {
            errors: ['An account with that email already exists.'],
            formData: req.body
        });
    }

    req.session.user = user;
    res.redirect('/');
});

router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

module.exports = router;
