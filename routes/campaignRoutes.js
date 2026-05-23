const express = require('express');
const router = express.Router();
const { getCampaign, updateCampaign } = require('../controllers/campaignController');

router.get('/', getCampaign);
router.put('/', updateCampaign);

module.exports = router;