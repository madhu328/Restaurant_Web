const express = require("express");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());

app.post("/api/send-email", (req, res) => {
  const { name, email, datetime, people, orders } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "your-email@gmail.com",
      pass: "your-email-password"
    }
  });

  const mailOptions = {
    from: "your-email@gmail.com",
    to: email,
    subject: "Table Booking Confirmation",
    text: Hello ${name},\n\nYour booking for ${people} people on ${datetime} has been received.\n\nExpected Orders: ${orders}
  };

  const express = require("express");
  const nodemailer = require("nodemailer");
  
  const app = express();
  app.use(express.json());
  
  app.post("/api/send-email", (req, res) => {
    const { name, email, datetime, people, orders } = req.body;
  
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your-email@gmail.com",
        pass: "your-email-password"
      }
    });

    const mailOptions = {
        from: "your-email@gmail.com",
        to: email,
        subject: "Table Booking Confirmation",
        text: Hello ${name},\n\nYour booking for ${people} people on ${datetime} has been received.\n\nExpected Orders: ${orders}
      };
    
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          return res.status(500).send(error.toString());
        }
        res.status(200).send("Email sent: " + info.response);
      });
    });
    
    app.listen(3000, () => console.log("Server started on port 3000"));
  
     