const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Company",
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  stipend: {
    type: Number,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  elegibility: {
    type: String,
    required: true
  },
  created_date: {
    type: Date,
    required: true
  }
});

module.exports = mongoose.model("Internship", internshipSchema, "tbl_internship");

