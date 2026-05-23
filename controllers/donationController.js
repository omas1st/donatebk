const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');
const { sendDonationEmail } = require('../utils/emailService');

// Create a new donation
exports.createDonation = async (req, res) => {
  try {
    const donationData = req.body;
    const { amount } = donationData;
    
    // Get current campaign
    let campaign = await Campaign.findOne();
    if (!campaign) {
      campaign = await Campaign.create({
        totalGoal: 50000,
        totalDonated: 0,
      });
    }
    
    // Check if donation amount is valid
    const remaining = campaign.totalGoal - campaign.totalDonated;
    if (amount > remaining) {
      return res.status(400).json({ 
        error: `Donation amount exceeds remaining goal. Remaining: $${remaining}` 
      });
    }
    
    // Update campaign totals
    campaign.totalDonated += amount;
    await campaign.save();
    
    // Save donation record
    const donation = new Donation(donationData);
    await donation.save();
    
    // Send email notification to admin
    await sendDonationEmail(donationData);
    
    res.status(201).json({
      success: true,
      message: 'Donation processed successfully',
      donation: {
        id: donation._id,
        amount: donation.amount,
        totalDonated: campaign.totalDonated,
        remaining: campaign.totalGoal - campaign.totalDonated,
      },
    });
  } catch (error) {
    console.error('Donation error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all donations (for admin panel)
exports.getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};