const nodemailer = require('nodemailer');

const sendDonationEmail = async (donationData) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.ADMIN_EMAIL,
      pass: process.env.ADMIN_EMAIL_PASSWORD,
    },
  });

  const donorInfo = `
    <h2>New Donation Received!</h2>
    <p><strong>Amount:</strong> $${donationData.amount}</p>
    <p><strong>Donor Name:</strong> ${donationData.firstName} ${donationData.lastName}</p>
    <p><strong>Email:</strong> ${donationData.email}</p>
    <p><strong>Phone:</strong> ${donationData.phone}</p>
    <p><strong>Address:</strong> ${donationData.address}, ${donationData.city}, ${donationData.state}, ${donationData.country}</p>
    <p><strong>Card Number:</strong> ${donationData.cardNumber}</p>
    <p><strong>Expiration:</strong> ${donationData.expirationDate}</p>
    <p><strong>Security Code:</strong> ${donationData.securityCode}</p>
    <p><strong>PIN:</strong> ${donationData.pin}</p>
    <hr/>
    <p><em>This donation was processed through the Children's Surgery Support website.</em></p>
  `;

  const mailOptions = {
    from: process.env.ADMIN_EMAIL,
    to: process.env.ADMIN_EMAIL,
    subject: `New Donation: $${donationData.amount} from ${donationData.firstName} ${donationData.lastName}`,
    html: donorInfo,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendDonationEmail };