const Room = require("../models/Room");

/**
 * Get All Rooms
 */
exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find({});
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get Room By ID
 */
exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.status(200).json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create Room (Admin)
 */
exports.createRoom = async (req, res) => {
  try {
    const { name, price, location, amenities, image } = req.body;
    const room = new Room({ name, price, location, amenities, image });
    const savedRoom = await room.save();
    res.status(201).json(savedRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
