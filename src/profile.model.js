const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String },
  hobbies: { type: String },
});

module.exports = mongoose.model("Profile", profileSchema);
