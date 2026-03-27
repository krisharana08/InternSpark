const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

router.post("/send-otp", async (req, res) => {

  try {

    const otp = Math.floor(100000 + Math.random() * 900000);

    const transporter = nodemailer.createTransport({

      service: "gmail",

      auth: {
        user: "chaudharifeny608@gmail.com",
        pass: "enpm gmkp qkip qboz"
      }

    });

    await transporter.sendMail({

      from: "chaudharifeny608@gmail.com",

      to: req.body.email,

      subject: "Email Verification OTP",

      text: `Your OTP is ${otp}`

    });

    res.json({ otp });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Email sending failed"
    });

  }

});

module.exports = router;