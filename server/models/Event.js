const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  date: String,
  time: String,
  venue: String,
  description: String,
  image: String   // 👈 add this
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
