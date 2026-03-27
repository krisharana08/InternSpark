const express = require("express");
const router = express.Router();
const Application = require("../models/Application");


/* ===============================
   CREATE APPLICATION
=============================== */
router.post("/", async (req, res) => {
  try {

    console.log("Request Body:", req.body);

    const { internship, student, resume_link } = req.body;

    if (!internship || !student || !resume_link) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const newApplication = new Application({
      internship,
      student,
      resume_link
    });

    await newApplication.save();

    res.status(201).json({
      message: "Application submitted successfully"
    });

  } catch (error) {

    console.error("FULL ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
});

// ✅ CHECK IF STUDENT ALREADY APPLIED
router.get("/check/:internshipId/:studentId", async (req, res) => {
  try {

    const { internshipId, studentId } = req.params;

    const existingApplication = await Application.findOne({
      internship: internshipId,
      student: studentId
    });

    if (existingApplication) {
      return res.json({
        alreadyApplied: true
      });
    }

    res.json({
      alreadyApplied: false
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});


/* ===============================
   ✅ GET ALL APPLICATIONS (REQUIRED FOR DASHBOARD)
=============================== */
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("internship")
      .populate("student");

    res.json(applications);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


/* ===============================
   GET APPLICATIONS BY STUDENT
=============================== */
router.get("/student/:studentId", async (req, res) => {
  try {
    const applications = await Application.find({
      student: req.params.studentId
    })
    .populate({
      path: "internship",
      populate: {
        path: "company",
        model: "Company"
      }
    });

    res.json(applications);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

/* ===============================
   GET APPLICATIONS BY COMPANY
=============================== */
router.get("/company/:companyId", async (req, res) => {

  try {

    const applications = await Application.find()

      .populate({
        path: "internship",
        match: { company: req.params.companyId },
        populate: {
          path: "company",
          model: "Company"
        }
      })

      .populate("student");


    // remove applications not belonging to company
    const filtered =
      applications.filter(app => app.internship !== null);


    res.json(filtered);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: error.message
    });

  }

});

/* ===============================
   UPDATE APPLICATION STATUS
=============================== */
router.put("/:id", async (req, res) => {

  try {

    const updated =
      await Application.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updated);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


module.exports = router;