const User = require("../models/User");
const Booking = require("../models/Booking");
const Room = require("../models/Room");
const Package = require("../models/Package");

/**
 * Get Stats (Summary for Dashboard)
 */
exports.getStats = async (req, res) => {
  try {
    const userCount = await User.countDocuments({});
    const bookingCount = await Booking.countDocuments({});
    const roomCount = await Room.countDocuments({});
    const packageCount = await Package.countDocuments({});
    
    const totalEarnings = await Booking.aggregate([
      { $match: { status: "confirmed" } },
      { $group: { _id: null, total: { $sum: "$total_price" } } }
    ]);

    res.status(200).json({
      users: userCount,
      bookings: bookingCount,
      rooms: roomCount,
      packages: packageCount,
      earnings: totalEarnings.length > 0 ? totalEarnings[0].total : 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= USER MANAGEMENT ================= */

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role === 'admin') return res.status(400).json({ message: "Cannot delete admin user" });
    
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= ROOM MANAGEMENT ================= */

exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find({});
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createRoom = async (req, res) => {
  try {
    const room = new Room(req.body);
    const savedRoom = await room.save();
    res.status(201).json(savedRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.status(200).json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.status(200).json({ message: "Room deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= PACKAGE MANAGEMENT ================= */

exports.getAllPackages = async (req, res) => {
  try {
    const packages = await Package.find({});
    res.status(200).json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPackage = async (req, res) => {
  try {
    const pkg = await Package.create(req.body);
    res.status(201).json(pkg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.status(200).json(pkg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.status(200).json({ message: "Package removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= BOOKING MANAGEMENT ================= */

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate("user_id", "name email").populate("room_id", "name");
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    // Strict status validation
    const allowedStatuses = ["confirmed", "cancelled", "pending", "blocked"]; // Added pending/blocked for internal admin use consistency, but confirmed/cancelled were requested specifically
    if (!allowedStatuses.includes(status)) {
       return res.status(400).json({ message: `Invalid status. Allowed: ${allowedStatuses.join(", ")}` });
    }

    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.status(200).json({ message: "Booking deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.blockRoomDates = async (req, res) => {
  try {
    const { roomId, check_in, check_out } = req.body;
    
    // Check if there are ANY conflicting bookings (even pending)
    const conflicting = await Booking.find({
       room_id: roomId,
       status: { $ne: "cancelled" },
       $or: [
         { check_in: { $lt: check_out, $gte: check_in } },
         { check_out: { $gt: check_in, $lte: check_out } },
         { check_in: { $lte: check_in }, check_out: { $gte: check_out } }
       ]
    });

    if (conflicting.length > 0) {
       return res.status(400).json({ message: "Conflict: This timeframe is already booked or blocked." });
    }

    const block = new Booking({
       user_id: req.user._id,
       room_id: roomId,
       check_in,
       check_out,
       total_price: 0,
       status: "blocked"
    });

    await block.save();
    res.status(201).json(block);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
