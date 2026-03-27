const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const Company = require("../models/Company");
const Admin = require("../models/Admin");
const bcrypt = require("bcrypt");

// FORGOT PASSWORD

router.post("/forgot-password", async (req, res) => {

  try {

    const { email } = req.body;

    let student = await Student.findOne({ s_email: email });
    if (student) {
      return res.json({ message: "Email verified", role: "student" });
    }

    let company = await Company.findOne({ c_email: email });
    if (company) {
      return res.json({ message: "Email verified", role: "company" });
    }

    let admin = await Admin.findOne({ admin_email: email });
    if (admin) {
      return res.json({ message: "Email verified", role: "admin" });
    }

    return res.status(404).json({ message: "Email not found" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

});

// RESET PASSWORD
router.post("/reset-password", async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    // 🔎 check input
    if (!email || !newPassword) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // =========================
    // STUDENT
    // =========================
    let student = await Student.findOne({ s_email: email });

    if (student) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      student.s_pwd = hashedPassword;
      await student.save();

      return res.json({ message: "Student password updated successfully" });
    }

    // =========================
    // COMPANY
    // =========================
    let company = await Company.findOne({ c_email: email });

    if (company) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      company.c_pwd = hashedPassword;
      await company.save();

      return res.json({ message: "Company password updated successfully" });
    }

    // =========================
    // ADMIN
    // =========================
    let admin = await Admin.findOne({ admin_email: email });

    if (admin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      admin.admin_pwd = hashedPassword;
      await admin.save();

      return res.json({ message: "Admin password updated successfully" });
    }

    // ❌ user not found
    return res.status(404).json({ message: "User not found" });

  } catch (error) {
    // 🔥 IMPORTANT DEBUG
    console.error("RESET PASSWORD ERROR:", error);

    res.status(500).json({
      message: "Server error while resetting password",
      error: error.message
    });
  }
});

module.exports = router;