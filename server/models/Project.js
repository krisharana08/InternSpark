const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",   // same as your model name
    required: true
  },
  p_title: {
    type: String,
    required: true
  },
  p_description: {
    type: String,
    required: true
  },
  p_link: {
    type: String,
    default: ""   // optional
  },
  created_date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Project", projectSchema, "tbl_projects");