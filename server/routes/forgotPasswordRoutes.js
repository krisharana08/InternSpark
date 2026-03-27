const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// CHECK IF EMAIL EXISTS
router.post("/forgot-password", async (req, res) => {

  try {

    const { email } = req.body;

    const student = await Student.findOne({ s_email: email });

    if (!student) {
      return res.status(404).json({ message: "Email not registered" });
    }

    res.json({
      message: "Email exists"
    });

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error" });

  }

});

module.exports = router;