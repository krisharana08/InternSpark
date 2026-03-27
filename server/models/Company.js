const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  c_name: {
    type: String,
    required: true
  },
  c_phone: {
    type: String,
    required: true
  },
  c_email: {
    type: String,
    required: true,
    unique: true
  },
  c_pwd: {
    type: String,
    required: true
  },
  c_website: {
    type: String,
    required: true
  },
  c_address: {
    type: String,
    required: true
  },
  c_date: {
    type: Date,
    required: true
  },
  c_type: {
    type: String,
    required: true
  },
  c_description: {
    type: String,
    required: true
  },
  c_logo: {
    type: String,
    required: true
  },

  // ✅ NEW FIELDS FOR PAYMENT SYSTEM
  postCount: {
    type: Number,
    default: 0   // first post free
  },
  hasPaid: {
    type: Boolean,
    default: false  // not paid initially
  },

  created_date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Company", companySchema, "tbl_company");