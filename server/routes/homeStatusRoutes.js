const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const Company = require("../models/Company");
const Internship = require("../models/Internship");

router.get("/", async (req, res) => {
  try {

    const totalStudents = await Student.countDocuments();
    const totalCompanies = await Company.countDocuments();
    const totalInternships = await Internship.countDocuments();

    const companies = await Company.find({})
      .select("c_name c_logo c_type c_website")
      .limit(6);

    res.json({
      totalStudents,
      totalCompanies,
      totalInternships,
      companies
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;