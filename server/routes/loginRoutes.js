const express = require("express");
const router = express.Router();

const Admin = require("../models/Admin");
const Student = require("../models/Student");
const Company = require("../models/Company");
const bcrypt = require("bcrypt");

router.post("/login", async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    let user;

    // 🔍 Find user
    if (userType === "Admin") {
      user = await Admin.findOne({ admin_email: email });
    } else if (userType === "Student") {
      user = await Student.findOne({ s_email: email });
    } else if (userType === "Company") {
      user = await Company.findOne({ c_email: email });
    }

    if (!user) {
      return res.status(401).json({ message: "Invalid Email or Password" });
    }

    // 🔐 Password match
    let isMatch = false;

    if (userType === "Admin") {
      isMatch = await bcrypt.compare(password, user.admin_pwd);
    } else if (userType === "Student") {
      isMatch = await bcrypt.compare(password, user.s_pwd);
    } else if (userType === "Company") {
      isMatch = await bcrypt.compare(password, user.c_pwd);
    }

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Email or Password" });
    }

    // ✅ Success
    res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        email,
        userType
      }
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;