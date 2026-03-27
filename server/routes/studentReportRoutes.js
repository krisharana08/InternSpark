const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

router.get("/student-report", async (req, res) => {

  try {

    const { gender, fromDate, toDate } = req.query;

    let filter = {};

    // Gender filter
    if (gender) {
      filter.s_gender = gender;
    }

    // Profile created date filter
    if (fromDate || toDate) {

      filter.created_date = {};

      if (fromDate) {
        filter.created_date.$gte = new Date(fromDate);
      }

      if (toDate) {
        filter.created_date.$lte = new Date(
          new Date(toDate).setHours(23, 59, 59, 999)
        );
      }

    }

    const students = await Student.find(filter)
      .sort({ created_date: -1 });

    res.json(students);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server Error" });

  }

});

module.exports = router;