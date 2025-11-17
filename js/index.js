// index.js
const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// POST route to send email
app.post("/send-email", async (req, res) => {
  const { name, email, datetime, people, orders } = req.body;

  // Configure Nodemailer with email service credentials
  const transporter = nodemailer.createTransport({
    service: "gmail", // or another email service like Yahoo, Outlook, etc.
    auth: {
      user: "your-email@gmail.com", // Replace with your email
      pass: "your-email-password"   // Replace with your email password or app password
    }
  });

  const mailOptions = {
    from: "your-email@gmail.com",
    to: email,
    subject: "Table Booking Confirmation",
    text: `
      Hello ${name},

 Your booking for ${people} people on ${datetime} has been received.
      Expected Orders: ${orders || "N/A"}

      Thank you!
    `
  };

  try {
    // Send the email
    await transporter.sendMail(mailOptions);
    res.status(200).send("Email sent successfully!");
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).send("Failed to send email.");
  }
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(Server is running on http://localhost:${PORT});
});