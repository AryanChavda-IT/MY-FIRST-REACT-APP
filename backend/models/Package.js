const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Package name is required"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Description is required"],
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
  },
  includes: {
    type: [String], // e.g., ["Breakfast", "Spa Access", "Airport Transfer"]
    default: [],
  },
  image: {
    type: String,
    default: "",
  },
  duration: {
    type: String, // e.g., "3 Days / 2 Nights"
    default: "1 Night",
  }
}, { timestamps: true });

module.exports = mongoose.model("Package", packageSchema);
