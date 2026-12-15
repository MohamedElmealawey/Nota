const { MailtrapClient } = require("mailtrap");
require("dotenv").config();

const TOKEN = process.env.MAIL_TOKEN;
const ENDPOINT = process.env.ENDPOINT;

const client = new MailtrapClient({ endpoint: ENDPOINT, token: TOKEN });

const sender = {
  email: "mailtrap@demomailtrap.com",
  name: "OTP Mail",
};

exports.sendOtpMail = async (to, otp) => {
  const recipients = [{ email: to }];

  try {
    await client.send({
      from: sender,
      to: recipients,
      subject: "Reset Your Password",
      html: `<p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>`,
    });
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Email send failed:", error);
    throw error;
  }
};