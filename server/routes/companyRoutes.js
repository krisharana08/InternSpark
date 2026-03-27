const express = require("express");
const router = express.Router();
const Company = require("../models/Company");
const Internship = require("../models/Internship");
const Application = require("../models/Application");
const bcrypt = require("bcrypt");

/* ===============================
CREATE COMPANY
=============================== */
router.post("/", async (req, res) => {
  try {
    const {
      c_name,
      c_phone,
      c_email,
      c_pwd,
      c_website,
      c_address,
      c_date,
      c_type,
      c_description,
      c_logo,
    } = req.body;

    // Check if company already exists
    const existing = await Company.findOne({ c_email });
    if (existing) {
      return res.status(400).json({ message: "Company already exists" });
    }

    // 🔐 HASH PASSWORD
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(c_pwd, salt);

    const newCompany = new Company({
      c_name,
      c_phone,
      c_email,
      c_pwd: hashedPassword, // ✅ store hashed password
      c_website,
      c_address,
      c_date,
      c_type,
      c_description,
      c_logo,
    });

    const savedCompany = await newCompany.save();
    res.status(201).json(savedCompany);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ===============================
GET ALL COMPANIES OR BY EMAIL
=============================== */
router.get("/", async (req, res) => {
  try {
    const { email } = req.query;

    if (email) {
      const company = await Company.findOne({ c_email: email });

      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }

      return res.json(company);
    }

    const companies = await Company.find();
    res.json(companies);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ===============================
GET COMPANY BY ID
=============================== */
router.get("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json(company);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ===============================
UPDATE COMPANY
=============================== */
router.put("/:id", async (req, res) => {
  try {
    const updateData = { ...req.body };

    // 🔐 If password is being updated → hash it
    if (updateData.c_pwd) {
      const salt = await bcrypt.genSalt(10);
      updateData.c_pwd = await bcrypt.hash(updateData.c_pwd, salt);
    }

    const updatedCompany = await Company.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedCompany) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json(updatedCompany);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ===============================
DELETE COMPANY + INTERNSHIPS + APPLICATIONS
=============================== */
router.delete("/:id", async (req, res) => {
  try {
    const companyId = req.params.id;

    //  1. Find all internships of this company
    const internships = await Internship.find({ company: companyId });

    //  2. Get internship IDs
    const internshipIds = internships.map((i) => i._id);

    //  3. Delete applications related to those internships
    await Application.deleteMany({
      internship: { $in: internshipIds }
    });

    //  4. Delete internships
    await Internship.deleteMany({ company: companyId });

    //  5. Delete company
    const deletedCompany = await Company.findByIdAndDelete(companyId);

    if (!deletedCompany) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json({
      message: "Company and all related data deleted successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;