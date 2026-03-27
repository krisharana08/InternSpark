const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  s_fullname: {
    type: String,
    required: true
  },
  s_email: {
    type: String,
    required: true,
    unique: true
  },
  s_pwd: {
    type: String,
    required: true
  },
  s_phone: {
    type: String,
    required: true
  },
  s_address: {
    type: String,
    required: true
  },
  s_gender: {
    type: String,
    required: true
  },
  s_dob: {
    type: Date,
    required: true
  },
  s_profileImage: {          
    type: String,
    default: "uploads/default.png"
  },
  created_date: {
    type: Date,
    default: Date.now
  }
});


module.exports = mongoose.model("Student", studentSchema, "tbl_student");
