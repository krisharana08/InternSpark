const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// ➕ Add Project
router.post("/", async (req, res) => {
  try {
    const { studentId, p_title, p_description, p_link } = req.body;

    if (!studentId) {
      return res.status(400).json({ error: "studentId is required" });
    }

    const project = new Project({
      studentId,
      p_title,
      p_description,
      p_link
    });

    await project.save();
    res.status(201).json(project);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get Projects
router.get("/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;

    if (!studentId || studentId === "null") {
      return res.status(400).json({ error: "Invalid studentId" });
    }

    const projects = await Project.find({ studentId });
    res.json(projects);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Update
router.put("/:id", async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;