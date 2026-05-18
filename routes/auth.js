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

router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

module.exports = router;
