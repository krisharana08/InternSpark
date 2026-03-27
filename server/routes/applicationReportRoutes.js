const express = require("express");
const router = express.Router();

const Application = require("../models/Application");

router.get("/application-report", async (req, res) => {

  try {

    const { company, internship, status, fromDate, toDate } = req.query;

    let filter = {};

    // Status filter
    if (status) {
      filter.status = status;
    }

    // Date range filter
    if (fromDate && toDate) {
      filter.applied_date = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate)
      };
    }

    let applications = await Application.find(filter)
      .populate("student", "s_fullname s_email")
      .populate({
        path: "internship",
        select: "title company",
        populate: {
          path: "company",
          select: "c_name"
        }
      });

    // Remove applications where student is deleted
    applications = applications.filter(app => app.student !== null);

    // Company filter
    if (company) {
      applications = applications.filter(app =>
        app.internship?.company?._id.toString() === company
      );
    }

    // Internship filter
    if (internship) {
      applications = applications.filter(app =>
        app.internship?._id.toString() === internship
      );
    }

    res.json(applications);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: error.message });

  }

});


module.exports = router;