const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  internship: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Internship",
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },
  resume_link: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ["Pending", "Accepted", "Rejected"],
    default: "Pending"
  },
  applied_date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Application", applicationSchema ,"tbl_application");
