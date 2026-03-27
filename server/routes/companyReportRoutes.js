const express = require("express");
const router = express.Router();

const Company = require("../models/Company");
const Internship = require("../models/Internship");

// GET COMPANY REPORT WITH INTERNSHIP COUNT
router.get("/company-report", async (req, res) => {

  try {

    const companies = await Company.find();

    const result = await Promise.all(
      companies.map(async (company) => {

        const count = await Internship.countDocuments({
          company: company._id
        });

        return {
          ...company._doc,
          internshipCount: count
        };

      })
    );

    res.json(result);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: error.message });

  }

});

module.exports = router;