const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

const Admin = require("../models/Admin");
const Student = require("../models/Student");
const Company = require("../models/Company");

router.post("/change-password", async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;

    let user = null;
    let userType = "";
    let passwordField = "";

    // =========================
    // 🔹 CHECK ADMIN
    // =========================
    user = await Admin.findOne({ admin_email: email });
    if (user) {
      userType = "Admin";
      passwordField = "admin_pwd";
    }

    // =========================
    // 🔹 CHECK STUDENT
    // =========================
    if (!user) {
      user = await Student.findOne({ s_email: email });
      if (user) {
        userType = "Student";
        passwordField = "s_pwd";
      }
    }

    // =========================
    // 🔹 CHECK COMPANY
    // =========================
    if (!user) {
      user = await Company.findOne({ c_email: email });
      if (user) {
        userType = "Company";
        passwordField = "c_pwd";
      }
    }

    // =========================
    // ❌ USER NOT FOUND
    // =========================
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // =========================
    // ✅ CHECK OLD PASSWORD
    // =========================
    const isMatch = await bcrypt.compare(oldPassword, user[passwordField]);

    if (!isMatch) {
      return res.status(400).json({ message: "Old password incorrect" });
    }

    // =========================
    // ✅ HASH NEW PASSWORD
    // =========================
    const salt = await bcrypt.genSalt(10);
    user[passwordField] = await bcrypt.hash(newPassword, salt);

    await user.save();

    res.json({
      message: `Password changed successfully for ${userType}`
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;