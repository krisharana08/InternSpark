const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  created_date: {
    type: Date,
    default: Date.now  
  }
},{ versionKey: false });

module.exports = mongoose.model("Contact", contactSchema ,"tbl_contact");
