const express = require("express");
const router = express.Router();

const Student = require("../../models/Student");
const Company = require("../../models/Company");
const Internship = require("../../models/Internship");
const Application = require("../../models/Application");

router.get("/stats", async (req, res) => {
  try {
    const userType = req.headers["usertype"];

    // ❌ Block non-admin users
    if (!userType || userType !== "Admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    // ✅ Your existing logic
    const totalStudents = await Student.countDocuments();
    const totalCompanies = await Company.countDocuments();
    const totalInternships = await Internship.countDocuments();
    const totalApplications = await Application.countDocuments();

    const recentInternships = await Internship
      .find()
      .sort({ created_date: -1 })
      .limit(5);

    const recentApplications = await Application
      .find()
      .populate("student")
      .populate("internship")
      .sort({ applied_date: -1 })
      .limit(5);

    res.json({
      stats: {
        totalStudents,
        totalCompanies,
        totalInternships,
        totalApplications
      },
      recentInternships,
      recentApplications
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;