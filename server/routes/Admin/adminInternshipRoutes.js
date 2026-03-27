const express = require("express");
const router = express.Router();
const Internship = require("../../models/Internship");
require("../../models/Company");

// ✅ Middleware-like check
const checkAdmin = (req, res, next) => {
  const userType = req.headers["usertype"];

  if (!userType || userType !== "Admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  next();
};

// 🔹 Get all internships
router.get("/", checkAdmin, async (req, res) => {
  try {
    const internships = await Internship.find()
      .populate("company", "c_name")
      .sort({ created_date: -1 });

    res.json(internships);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// 🔹 Delete internship
router.delete("/:id", checkAdmin, async (req, res) => {
  try {
    const deletedInternship = await Internship.findByIdAndDelete(req.params.id);

    if (!deletedInternship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    res.json({ message: "Internship deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;