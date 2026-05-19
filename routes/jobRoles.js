var express = require('express');
var router = express.Router();
const JobRoleService = require('../services/jobRoleService');
const requireAdmin = require('../middleware/requireAdmin');
const jobRoleService = new JobRoleService();

router.get('/', (req, res) => {
    const roles = jobRoleService.getAllRoles();
    res.render('jobRoleList', { roles });
});

router.get('/edit/:id', (req, res) => {
    const role = jobRoleService.getRoleById(parseInt(req.params.id));
    if (!role) return res.status(404).send('Job role not found');
    res.render('editJobRole', { role, errors: [] });
});

router.post('/edit/:id', requireAdmin, (req, res) => {
    const id = parseInt(req.params.id);
    const { name, level, capability, description } = req.body;
    const errors = [];

    if (!name || !level || !capability || !description) {
        errors.push('All fields are required.');
    }

    if (errors.length > 0) {
        return res.render('editJobRole', {
            role: { id, name, level, capability, description },
            errors
        });
    }

    const updated = jobRoleService.updateRole(id, { name, level, capability, description });
    if (!updated) return res.status(404).send('Job role not found');
    res.redirect('/job-roles');
});

router.get('/add', (req, res) => {
    res.render('addJobRole', { errors: [], formData: {} });
});

router.post('/add', requireAdmin, (req, res) => {
    const { name, level, capability, description } = req.body;
    const errors = [];

    if (!name || !level || !capability || !description) {
        errors.push('All fields are required.');
    }

    if (errors.length > 0) {
        return res.render('addJobRole', { errors, formData: { name, level, capability, description } });
    }

    jobRoleService.createRole({ name, level, capability, description });
    res.redirect('/job-roles');
});

router.get('/delete/:id', (req, res) => {
    const role = jobRoleService.getRoleById(parseInt(req.params.id));
    if (!role) return res.status(404).send('Job role not found');
    res.render('deleteJobRole', { role });
});

router.post('/delete/:id', requireAdmin, (req, res) => {
    const deleted = jobRoleService.deleteRole(parseInt(req.params.id));
    if (!deleted) return res.status(404).send('Job role not found');
    res.redirect('/job-roles');
});

module.exports = router;
