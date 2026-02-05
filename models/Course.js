const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  duration: {
    type: String, // example: "3 Months"
    required: true,
  },
});

module.exports = mongoose.model("Course", courseSchema);
