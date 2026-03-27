const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

// POST feedback
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields required" });
    }

    const newFeedback = await Feedback.create({
      name,
      email,
      subject,
      message
    });

    res.status(201).json(newFeedback);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/report", async (req, res) => {

  try {

    const feedbacks = await Feedback.find()
      .sort({ createdAt: -1 });

    res.json(feedbacks);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

module.exports = router;
