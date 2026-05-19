function requireAdmin(req, res, next) {
    if (!req.session.user) return res.redirect('/login');
    if (req.session.user.accessRole !== 'admin') {
        return res.status(403).render('403');
    }
    next();
}

module.exports = requireAdmin;
