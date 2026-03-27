const express = require("express");
const router = express.Router();
const Student = require("../../models/Student");
const Application = require("../../models/Application"); // ✅ ADD THIS


/* ===============================
GET ALL STUDENTS
=============================== */
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ _id: -1 });
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


/* ===============================
DELETE STUDENT + APPLICATIONS
=============================== */
router.delete("/:id", async (req, res) => {
  try {
    const studentId = req.params.id;

    // 🔥 DELETE ALL APPLICATIONS
    await Application.deleteMany({ student: studentId });

    // 🔥 DELETE STUDENT
    const deleted = await Student.findByIdAndDelete(studentId);

    if (!deleted) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student and applications deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Delete failed" });
  }
});


module.exports = router;