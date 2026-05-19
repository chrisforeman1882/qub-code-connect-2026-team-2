var express = require('express');
var router = express.Router();
const JobRoleService = require('../services/jobRoleService');
const jobRoleService = new JobRoleService();

router.get('/', function(req, res, next) {
  const allRoles = jobRoleService.getAllRoles();
  const recentRoles = [...allRoles].sort((a, b) => b.id - a.id).slice(0, 3);
  res.render('index', { recentRoles });
});

module.exports = router;
