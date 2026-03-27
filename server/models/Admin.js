const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  admin_email: {
    type: String,
    required: true
  },
  admin_pwd: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Admin", adminSchema ,"tbl_admin");
