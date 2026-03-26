const express = require('express');
const router = express.Router({ mergeParams: true });
const { placeBid, getBidsByJob } = require('../controllers/bidsController');
const auth = require('../middleware/auth');

router.post('/', auth, placeBid);
router.get('/', getBidsByJob);

module.exports = router;
