const Campaign = require('../models/Campaign');

// Get campaign data
exports.getCampaign = async (req, res) => {
  try {
    let campaign = await Campaign.findOne();
    if (!campaign) {
      campaign = await Campaign.create({
        totalGoal: 50000,
        totalDonated: 12500,
      });
    }
    res.json(campaign);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update campaign (totalGoal and totalDonated)
exports.updateCampaign = async (req, res) => {
  try {
    const { totalGoal, totalDonated } = req.body;
    
    if (totalDonated > totalGoal) {
      return res.status(400).json({ error: 'Donated amount cannot exceed goal' });
    }
    
    let campaign = await Campaign.findOne();
    if (!campaign) {
      campaign = new Campaign();
    }
    
    campaign.totalGoal = totalGoal;
    campaign.totalDonated = totalDonated;
    campaign.updatedAt = Date.now();
    
    await campaign.save();
    res.json(campaign);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};