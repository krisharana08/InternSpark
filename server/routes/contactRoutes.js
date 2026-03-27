const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// ✅ ADD THIS ROUTE
router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // validation (optional but good)
    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newContact = new Contact({
      name,
      email,
      message
    });

    await newContact.save();

    res.status(201).json({
      message: "Message sent successfully"
    });

  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({
      message: "Server Error"
    });
  }
});

// Get all contact messages
  router.get("/contact/report", async (req, res) => {
  try {

  const contacts = await Contact.find().sort({ created_date: -1 });

  res.status(200).json(contacts);


  } catch (error) {


  console.error("Error fetching contacts:", error);

  res.status(500).json({
    message: "Server Error"
  });


  }
  });

module.exports = router;
