const express = require('express');
const router = express.Router();
const { createJob, getJobs, getJobDetails } = require('../controllers/jobsController');
const auth = require('../middleware/auth');

router.post('/', auth, createJob);
router.get('/', getJobs);
router.get('/:id', getJobDetails);

module.exports = router;
