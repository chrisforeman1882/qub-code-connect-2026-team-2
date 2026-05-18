var express = require('express');
var router = express.Router();

const JobRoleService = require('../services/jobRoleService');
const jobRoleService = new JobRoleService();

router.get('/', (req, res) => {
  const jobRoles = jobRoleService.getJobRoles();
  res.render('jobRolesList', { jobRoles: jobRoles });
});

module.exports = router;
