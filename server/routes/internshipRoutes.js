const express = require("express");
const router = express.Router();
const Internship = require("../models/Internship");
const Company = require("../models/Company");


// ================= GET ALL =================
router.get("/", async (req, res) => {
  try {
    const internships = await Internship.find();
    res.json(internships);
  } catch (error)  {
    res.status(500).json({ message: error.message });
  }
});


// ================= GET BY COMPANY =================
// IMPORTANT: place BEFORE /:id
router.get("/company/:companyId", async (req, res) => {
  try {
    const internships = await Internship.find({
      company: req.params.companyId,
    });
    res.json(internships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ================= GET BY ID =================
router.get("/:id", async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship)
      return res.status(404).json({
        message: "Internship not found",
      });

    res.json(internship);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// ================= UPDATE =================
router.put("/:id", async (req, res) => {
  try {

    console.log("UPDATE HIT:", req.params.id);

    const updatedInternship =
      await Internship.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedInternship)
      return res.status(404).json({
        message: "Internship not found",
      });

    res.json(updatedInternship);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// ================= DELETE =================
router.delete("/:id", async (req, res) => {
  try {

    const deletedInternship =
      await Internship.findByIdAndDelete(req.params.id);

    if (!deletedInternship)
      return res.status(404).json({
        message: "Internship not found",
      });

    res.json({
      message: "Deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// ================= CREATE =================
// ================= CREATE =================
router.post("/", async (req, res) => {
  try {
    const { company } = req.body; // companyId coming from frontend

    // 🔍 GET COMPANY
    const companyData = await Company.findById(company);

    if (!companyData) {
      return res.status(404).json({
        message: "Company not found"
      });
    }

    // 🚫 BLOCK CONDITION (Freemium Logic)
    if (companyData.postCount >= 1 && !companyData.hasPaid) {
      return res.status(403).json({
        message: "Free limit reached. Please pay ₹99 to post more internships."
      });
    }

    // ✅ CREATE INTERNSHIP
    const internship = await Internship.create(req.body);

    // 🔢 INCREMENT POST COUNT
    companyData.postCount += 1;
    await companyData.save();

    res.status(201).json({
      message: "Internship posted successfully",
      internship
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});



module.exports = router;