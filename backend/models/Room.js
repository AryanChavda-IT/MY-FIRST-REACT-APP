const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Room name is required"],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
  },
  location: {
    type: String, // Added location
    required: [true, "Location is required"],
    default: "Hideaway Resort"
  },
  amenities: {
    type: [String],
    default: [],
  },
  image: {
    type: String, // Single image URL for simplicity
    default: "https://via.placeholder.com/800x500?text=Hideaway+Resort",
  }
}, { timestamps: true });

module.exports = mongoose.model("Room", roomSchema);
